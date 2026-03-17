import pool from './db.js';
import dotenv from 'dotenv';

dotenv.config();

const initializeDatabase = async () => {
  try {
    console.log('🔄 Initializing database...');

    // ── CREATE RESTAURANTS TABLE ──
    await pool.query(`
      CREATE TABLE IF NOT EXISTS restaurants (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        description TEXT,
        logo_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✓ Restaurants table created');

    // ── CREATE CATEGORIES TABLE ──
    await pool.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        restaurant_id INTEGER NOT NULL REFERENCES restaurants(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        emoji VARCHAR(10),
        display_order INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✓ Categories table created');

    // ── CREATE DISHES TABLE ──
    await pool.query(`
      CREATE TABLE IF NOT EXISTS dishes (
        id SERIAL PRIMARY KEY,
        category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10, 2) NOT NULL,
        size_variant VARCHAR(50),
        emoji VARCHAR(10),
        model_url VARCHAR(500),
        display_order INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✓ Dishes table created');

    // ── SEED SAMPLE DATA ──
    console.log('🌱 Seeding sample data...');

    // Insert Bloom Cafe restaurant
    const restaurantResult = await pool.query(
      `INSERT INTO restaurants (name, slug, description)
       VALUES ($1, $2, $3)
       ON CONFLICT(slug) DO NOTHING
       RETURNING id;`,
      ['Bloom Cafe', 'bloom-cafe', 'A cozy café with artisanal pastries and specialty coffee']
    );

    let restaurantId;
    if (restaurantResult.rows.length > 0) {
      restaurantId = restaurantResult.rows[0].id;
      console.log(`✓ Restaurant created (ID: ${restaurantId})`);
    } else {
      // If it already exists, fetch it
      const existing = await pool.query('SELECT id FROM restaurants WHERE slug = $1', ['bloom-cafe']);
      restaurantId = existing.rows[0].id;
      console.log(`✓ Restaurant already exists (ID: ${restaurantId})`);
    }

    // ── INSERT CATEGORIES ──
    const pizzaResult = await pool.query(
      `INSERT INTO categories (restaurant_id, name, emoji, display_order)
       VALUES ($1, $2, $3, $4)
       RETURNING id;`,
      [restaurantId, 'Pizza', '🍕', 1]
    );
    const pizzaCategoryId = pizzaResult.rows[0].id;
    console.log(`✓ Pizza category created (ID: ${pizzaCategoryId})`);

    const drinksResult = await pool.query(
      `INSERT INTO categories (restaurant_id, name, emoji, display_order)
       VALUES ($1, $2, $3, $4)
       RETURNING id;`,
      [restaurantId, 'Drinks', '☕', 2]
    );
    const drinksCategoryId = drinksResult.rows[0].id;
    console.log(`✓ Drinks category created (ID: ${drinksCategoryId})`);

    // ── INSERT DISHES ──
    // Pizza dishes
    await pool.query(
      `INSERT INTO dishes (category_id, name, description, price, size_variant, emoji, model_url, display_order)
       VALUES 
       ($1, $2, $3, $4, $5, $6, $7, $8),
       ($1, $8, $9, $10, $11, $6, $12, $13)
       ON CONFLICT DO NOTHING;`,
      [
        pizzaCategoryId,
        'Margherita Pizza',
        'Classic San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
        299,
        'Regular',
        '🍕',
        '/models/mpizzar.glb',
        1,
        'Margherita Pizza',
        'Classic San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
        449,
        'Large',
        '/models/mpizzal.glb',
        2
      ]
    );
    console.log('✓ Pizza dishes created');

    // Coffee dishes
    await pool.query(
      `INSERT INTO dishes (category_id, name, description, price, size_variant, emoji, model_url, display_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       ON CONFLICT DO NOTHING;`,
      [
        drinksCategoryId,
        'Latte',
        'Smooth double espresso with steamed whole milk and a delicate microfoam art',
        180,
        'Regular',
        '☕',
        '/models/coffee.glb',
        1
      ]
    );
    console.log('✓ Coffee dishes created');

    console.log('\n✅ Database initialized successfully!');
    console.log(`📍 Restaurant ID: ${restaurantId}`);
    console.log('🔗 Use this ID to fetch menu data from /api/menu/:restaurantId');

  } catch (error) {
    console.error('❌ Error initializing database:', error);
    process.exit(1);
  } finally {
    pool.end();
  }
};

initializeDatabase();
