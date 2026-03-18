import { prisma } from '../lib/prisma.js';

async function main() {
  try {
    console.log('Seeding root Prisma database...');

    const bloomRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'bloom-cafe' },
      update: {
        name: 'Bloom Cafe',
        description: 'A cozy cafe with artisanal pastries and specialty coffee',
      },
      create: {
        name: 'Bloom Cafe',
        slug: 'bloom-cafe',
        description: 'A cozy cafe with artisanal pastries and specialty coffee',
      },
    });

    // Reset menu for deterministic seed runs.
    await prisma.category.deleteMany({
      where: { restaurantId: bloomRestaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: bloomRestaurant.id,
        name: 'Pizza',
        emoji: '🍕',
        displayOrder: 1,
        dishes: {
          create: [
            {
              name: 'Margherita Pizza',
              description: 'Classic San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
              price: 299,
              sizeVariant: 'Regular',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Margherita Pizza',
              description: 'Classic San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
              price: 449,
              sizeVariant: 'Large',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 2,
            },
            {
              name: 'Farmhouse Pizza',
              description: 'Bell peppers, onion, mushroom, mozzarella, oregano, and house tomato sauce',
              price: 369,
              sizeVariant: 'Regular',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 3,
            },
            {
              name: 'Farmhouse Pizza',
              description: 'Bell peppers, onion, mushroom, mozzarella, oregano, and house tomato sauce',
              price: 529,
              sizeVariant: 'Large',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 4,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: bloomRestaurant.id,
        name: 'Drinks',
        emoji: '☕',
        displayOrder: 2,
        dishes: {
          create: [
            {
              name: 'Latte',
              description: 'Smooth double espresso with steamed whole milk and a delicate microfoam art',
              price: 180,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Cappuccino',
              description: 'Rich espresso with velvety steamed milk and thick foam',
              price: 170,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Cold Brew',
              description: 'Slow-steeped coffee served chilled over ice',
              price: 190,
              sizeVariant: 'Regular',
              emoji: '🧊',
              imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: bloomRestaurant.id,
        name: 'Desserts',
        emoji: '🍰',
        displayOrder: 3,
        dishes: {
          create: [
            {
              name: 'Tiramisu Cup',
              description: 'Mascarpone cream, coffee-soaked sponge, and cocoa dust',
              price: 220,
              sizeVariant: 'Standard',
              emoji: '🍰',
              imageUrl: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Baked Cheesecake',
              description: 'Classic New York style cheesecake with berry compote',
              price: 240,
              sizeVariant: 'Standard',
              emoji: '🍰',
              imageUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: bloomRestaurant.id,
        name: 'Sandwiches',
        emoji: '🥪',
        displayOrder: 4,
        dishes: {
          create: [
            {
              name: 'Pesto Veggie Panini',
              description: 'Grilled panini with basil pesto, mozzarella, tomato, and zucchini',
              price: 260,
              sizeVariant: 'Regular',
              emoji: '🥪',
              imageUrl: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Smoked Chicken Melt',
              description: 'Toasted sourdough, smoked chicken, cheddar, caramelized onion',
              price: 320,
              sizeVariant: 'Regular',
              emoji: '🥪',
              imageUrl: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    const zocaRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'zoca-cafe' },
      update: {
        name: 'ZOCA Cafe',
        description: 'Specialty Coffee & All Day Dining',
      },
      create: {
        name: 'ZOCA Cafe',
        slug: 'zoca-cafe',
        description: 'Specialty Coffee & All Day Dining',
      },
    });

    await prisma.category.deleteMany({
      where: { restaurantId: zocaRestaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: zocaRestaurant.id,
        name: 'Pizza',
        emoji: '🍕',
        displayOrder: 1,
        dishes: {
          create: [
            {
              name: 'Margherita Pizza',
              description: 'Classic San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
              price: 299,
              sizeVariant: 'Regular',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Margherita Pizza',
              description: 'Classic San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
              price: 449,
              sizeVariant: 'Large',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 2,
            },
            {
              name: 'Farmhouse Pizza',
              description: 'Bell peppers, onion, mushroom, mozzarella, oregano, and house tomato sauce',
              price: 369,
              sizeVariant: 'Regular',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 3,
            },
            {
              name: 'Farmhouse Pizza',
              description: 'Bell peppers, onion, mushroom, mozzarella, oregano, and house tomato sauce',
              price: 529,
              sizeVariant: 'Large',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 4,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: zocaRestaurant.id,
        name: 'Drinks',
        emoji: '☕',
        displayOrder: 2,
        dishes: {
          create: [
            {
              name: 'Latte',
              description: 'Smooth double espresso with steamed whole milk and a delicate microfoam art',
              price: 180,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Cappuccino',
              description: 'Rich espresso with velvety steamed milk and thick foam',
              price: 170,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Cold Brew',
              description: 'Slow-steeped coffee served chilled over ice',
              price: 190,
              sizeVariant: 'Regular',
              emoji: '🧊',
              imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: zocaRestaurant.id,
        name: 'Desserts',
        emoji: '🍰',
        displayOrder: 3,
        dishes: {
          create: [
            {
              name: 'Tiramisu Cup',
              description: 'Mascarpone cream, coffee-soaked sponge, and cocoa dust',
              price: 220,
              sizeVariant: 'Standard',
              emoji: '🍰',
              imageUrl: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Baked Cheesecake',
              description: 'Classic New York style cheesecake with berry compote',
              price: 240,
              sizeVariant: 'Standard',
              emoji: '🍰',
              imageUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: zocaRestaurant.id,
        name: 'Sandwiches',
        emoji: '🥪',
        displayOrder: 4,
        dishes: {
          create: [
            {
              name: 'Pesto Veggie Panini',
              description: 'Grilled panini with basil pesto, mozzarella, tomato, and zucchini',
              price: 260,
              sizeVariant: 'Regular',
              emoji: '🥪',
              imageUrl: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Smoked Chicken Melt',
              description: 'Toasted sourdough, smoked chicken, cheddar, caramelized onion',
              price: 320,
              sizeVariant: 'Regular',
              emoji: '🥪',
              imageUrl: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    console.log('Seed complete.');
    console.log(`Bloom Cafe ID: ${bloomRestaurant.id}`);
    console.log(`ZOCA Cafe ID: ${zocaRestaurant.id}`);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
