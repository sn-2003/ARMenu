import { prisma } from '../lib/prisma.js';

async function main() {
  try {
    console.log('Seeding root Prisma database...');

    const restaurant = await prisma.restaurant.upsert({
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
      where: { restaurantId: restaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: restaurant.id,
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
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Margherita Pizza',
              description: 'Classic San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
              price: 449,
              sizeVariant: 'Large',
              emoji: '🍕',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: restaurant.id,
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
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
          ],
        },
      },
    });

    console.log('Seed complete.');
    console.log(`Restaurant ID: ${restaurant.id}`);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
