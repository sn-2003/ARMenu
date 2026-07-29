import { prisma } from '../../src/lib/prisma.ts';

async function main() {
  try {
    console.log('🌱 Seeding database with Prisma...');

    // Create or get Bloom Cafe restaurant
    const restaurant = await prisma.restaurant.upsert({
      where: { slug: 'bloom-cafe' },
      update: {},
      create: {
        name: 'Bloom Cafe',
        slug: 'bloom-cafe',
        description: 'A cozy café with artisanal pastries and specialty coffee'
      }
    });
    console.log(`✓ Restaurant: ${restaurant.name} (ID: ${restaurant.id})`);

    // Create Pizza category
    const pizzaCategory = await prisma.category.upsert({
      where: { id: 1 },
      update: {},
      create: {
        restaurantId: restaurant.id,
        name: 'Pizza',
        emoji: '🍕',
        displayOrder: 1
      }
    });
    console.log(`✓ Pizza category created (ID: ${pizzaCategory.id})`);

    // Create Drinks category
    const drinksCategory = await prisma.category.upsert({
      where: { id: 2 },
      update: {},
      create: {
        restaurantId: restaurant.id,
        name: 'Drinks',
        emoji: '☕',
        displayOrder: 2
      }
    });
    console.log(`✓ Drinks category created (ID: ${drinksCategory.id})`);

    // Create Pizza dishes
    await prisma.dish.upsert({
      where: { id: 1 },
      update: {},
      create: {
        categoryId: pizzaCategory.id,
        name: 'Margherita Pizza',
        description: 'Classic San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
        price: 299,
        sizeVariant: 'Regular',
        emoji: '🍕',
        modelUrl: '/models/mpizzar.glb',
        displayOrder: 1
      }
    });

    await prisma.dish.upsert({
      where: { id: 2 },
      update: {},
      create: {
        categoryId: pizzaCategory.id,
        name: 'Margherita Pizza',
        description: 'Classic San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
        price: 449,
        sizeVariant: 'Large',
        emoji: '🍕',
        modelUrl: '/models/mpizzal.glb',
        displayOrder: 2
      }
    });
    console.log(`✓ Pizza dishes created`);

    // Create Coffee dish
    await prisma.dish.upsert({
      where: { id: 3 },
      update: {},
      create: {
        categoryId: drinksCategory.id,
        name: 'Latte',
        description: 'Smooth double espresso with steamed whole milk and a delicate microfoam art',
        price: 180,
        sizeVariant: 'Regular',
        emoji: '☕',
        modelUrl: '/models/coffee.glb',
        displayOrder: 1
      }
    });
    console.log(`✓ Coffee dishes created`);

    console.log('\n✅ Database seeded successfully!');
    console.log(`📍 Restaurant ID: ${restaurant.id}`);
    console.log('🔗 Use ID 1 to fetch menu: /api/menu/1');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
