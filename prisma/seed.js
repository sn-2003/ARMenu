import { prisma } from '../src/lib/prisma.ts';
import { randomUUID } from 'crypto';

async function main() {
  try {
    console.log('Seeding root Prisma database...');

    const tenantId = randomUUID();

    const bloomRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'bloom-cafe' },
      update: {
        name: 'Bloom Cafe',
        description: 'A cozy cafe with artisanal pastries and specialty coffee',
      },
      create: {
        id: tenantId,
        tenantId,
        name: 'Bloom Cafe',
        slug: 'bloom-cafe',
        description: 'A cozy cafe with artisanal pastries and specialty coffee',
        theme: {
          create: {
            primaryColor: '#3dd6a0',
            secondaryColor: '#54a8ff',
            backgroundColor: '#0f131a',
            textColor: '#edf2ff',
          },
        },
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

    const zocaTenantId = randomUUID();

    const zocaRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'zoca-cafe' },
      update: {
        name: 'ZOCA Cafe',
        description: 'Specialty Coffee & All Day Dining',
      },
      create: {
        id: zocaTenantId,
        tenantId: zocaTenantId,
        name: 'ZOCA Cafe',
        slug: 'zoca-cafe',
        description: 'Specialty Coffee & All Day Dining',
        theme: {
          create: {
            primaryColor: '#ff6b6b',
            secondaryColor: '#ffd93d',
            backgroundColor: '#1a1a2e',
            textColor: '#ffffff',
          },
        },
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

    const thamelTenantId = randomUUID();

    const thamelRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'thamel-cafe' },
      update: {
        name: 'Thamel Cafe',
        description: 'Himalayan soul meets global flavours',
      },
      create: {
        id: thamelTenantId,
        tenantId: thamelTenantId,
        name: 'Thamel Cafe',
        slug: 'thamel-cafe',
        description: 'Himalayan soul meets global flavours',
        theme: {
          create: {
            primaryColor: '#e63946',
            secondaryColor: '#457b9d',
            backgroundColor: '#1d3557',
            textColor: '#f1faee',
          },
        },
      },
    });

    await prisma.category.deleteMany({
      where: { restaurantId: thamelRestaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: thamelRestaurant.id,
        name: 'Himalayan Comforts',
        emoji: '🥟',
        displayOrder: 1,
        dishes: {
          create: [
            {
              name: 'Thamel Mo:Mo',
              description: 'Steamed dumplings with savory vegetable filling and house chutneys',
              price: 259,
              sizeVariant: 'Regular',
              emoji: '🥟',
              imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Kothey Mo:Mo',
              description: 'Pan-seared momo with smoky edges and spicy tomato-sesame dip',
              price: 289,
              sizeVariant: 'Regular',
              emoji: '🥟',
              imageUrl: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 2,
            },
            {
              name: 'Thukpa Noodles',
              description: 'Aromatic noodle soup with vegetables, herbs, and warming mountain spices',
              price: 329,
              sizeVariant: 'Regular',
              emoji: '🍜',
              imageUrl: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: thamelRestaurant.id,
        name: 'Street Specials',
        emoji: '🌶️',
        displayOrder: 2,
        dishes: {
          create: [
            {
              name: 'Wai Wai Sadeko',
              description: 'Crushed wai wai tossed with fresh herbs, chilies, citrus, and crunch',
              price: 199,
              sizeVariant: 'Regular',
              emoji: '🌶️',
              imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Peanut Sadeko',
              description: 'Roasted peanuts mixed with onion, herbs, chili, and tangy Himalayan seasoning',
              price: 189,
              sizeVariant: 'Regular',
              emoji: '🥜',
              imageUrl: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Mushroom Choila',
              description: 'Charred mushroom tossed in mustard oil, garlic, chili, and mountain spices',
              price: 299,
              sizeVariant: 'Regular',
              emoji: '🍄',
              imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: thamelRestaurant.id,
        name: 'Signature Drinks',
        emoji: '☕',
        displayOrder: 3,
        dishes: {
          create: [
            {
              name: 'Himalayan Hot Toddy',
              description: 'Warm spiced brew with citrus peel, ginger, and local aromatic herbs',
              price: 249,
              sizeVariant: 'Regular',
              emoji: '🍵',
              imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Butter Tea',
              description: 'Traditional creamy salted tea inspired by high-altitude Himalayan kitchens',
              price: 179,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    const calmCupTenantId = randomUUID();

    const calmCupRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'calm-cup-cafe' },
      update: {
        name: 'Calm Cup Cafe',
        description: 'Slow living in every sip',
      },
      create: {
        id: calmCupTenantId,
        tenantId: calmCupTenantId,
        name: 'Calm Cup Cafe',
        slug: 'calm-cup-cafe',
        description: 'Slow living in every sip',
        theme: {
          create: {
            primaryColor: '#a8dadc',
            secondaryColor: '#457b9d',
            backgroundColor: '#1d3557',
            textColor: '#f1faee',
          },
        },
      },
    });

    await prisma.category.deleteMany({
      where: { restaurantId: calmCupRestaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: calmCupRestaurant.id,
        name: 'Coffee Rituals',
        emoji: '☕',
        displayOrder: 1,
        dishes: {
          create: [
            {
              name: 'Cold Brewed Calm',
              description: 'Slow-steeped overnight, smooth and quietly refreshing for deep work hours',
              price: 230,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Almond Cloud Latte',
              description: 'Velvet espresso and almond milk layered into a soft, nutty finish',
              price: 260,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Forest Matcha Pour',
              description: 'Ceremonial matcha whisked gently for a clean and grounded lift',
              price: 275,
              sizeVariant: 'Regular',
              emoji: '🍵',
              imageUrl: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: calmCupRestaurant.id,
        name: 'Nourishing Plates',
        emoji: '🥗',
        displayOrder: 2,
        dishes: {
          create: [
            {
              name: 'Avocado Garden Tartine',
              description: 'Sourdough, herbed avocado, citrus salt, and micro greens in every bite',
              price: 345,
              sizeVariant: 'Regular',
              emoji: '🥑',
              imageUrl: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Chia Hearth Bowl',
              description: 'Warm grains, roasted vegetables, seeds, and tahini for a balanced pause',
              price: 390,
              sizeVariant: 'Regular',
              emoji: '🥣',
              imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 2,
            },
            {
              name: 'Honey Thyme Toast',
              description: 'Ricotta, honey, and thyme on toasted country bread, soft and fragrant',
              price: 310,
              sizeVariant: 'Regular',
              emoji: '🍞',
              imageUrl: 'https://images.unsplash.com/photo-1513442542250-854d436a73f2?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: calmCupRestaurant.id,
        name: 'Calm Bites',
        emoji: '🍪',
        displayOrder: 3,
        dishes: {
          create: [
            {
              name: 'Date Walnut Slice',
              description: 'Dense, naturally sweet, and perfect beside a long afternoon coffee',
              price: 190,
              sizeVariant: 'Regular',
              emoji: '🍰',
              imageUrl: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Cacao Hemp Truffle',
              description: 'Dark cacao and hemp hearts rolled into a soft, energizing bite',
              price: 210,
              sizeVariant: 'Regular',
              emoji: '🍫',
              imageUrl: 'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: calmCupRestaurant.id,
        name: 'Hemp Creations',
        emoji: '🌿',
        displayOrder: 4,
        dishes: {
          create: [
            {
              name: 'Golden Hemp Latte',
              description: 'Turmeric, hemp milk, and warm spice blended into a gentle evening cup',
              price: 285,
              sizeVariant: 'Regular',
              emoji: '🌿',
              imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Hemp Pesto Open Toast',
              description: 'Fresh basil-hemp pesto on rustic bread with a squeeze of lemon',
              price: 330,
              sizeVariant: 'Regular',
              emoji: '🌿',
              imageUrl: 'https://images.unsplash.com/photo-1529059997568-3d847b1154f0?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    const bigTreeTenantId = randomUUID();

    const bigTreeRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'big-tree-cafe' },
      update: {
        name: 'Big Tree Cafe',
        description: 'A dreamy garden where evenings glow with fairy lights',
      },
      create: {
        id: bigTreeTenantId,
        tenantId: bigTreeTenantId,
        name: 'Big Tree Cafe',
        slug: 'big-tree-cafe',
        description: 'A dreamy garden where evenings glow with fairy lights',
        theme: {
          create: {
            primaryColor: '#2d6a4f',
            secondaryColor: '#40916c',
            backgroundColor: '#1b4332',
            textColor: '#d8f3dc',
          },
        },
      },
    });

    await prisma.category.deleteMany({
      where: { restaurantId: bigTreeRestaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: bigTreeRestaurant.id,
        name: 'Garden Bites',
        emoji: '🌿',
        displayOrder: 1,
        dishes: {
          create: [
            {
              name: 'Smoked Olive Bruschetta',
              description: 'Charred bread, olive tapenade, and creamy burrata made for slow sunset starters',
              price: 345,
              sizeVariant: 'Regular',
              emoji: '🍞',
              imageUrl: 'https://images.unsplash.com/photo-1513442542250-854d436a73f2?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Garden Mezze Platter',
              description: 'Silky hummus, whipped feta, roasted peppers, and warm pita in one lush spread',
              price: 390,
              sizeVariant: 'Regular',
              emoji: '🥗',
              imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: bigTreeRestaurant.id,
        name: 'Treehouse Specials',
        emoji: '🌳',
        displayOrder: 2,
        dishes: {
          create: [
            {
              name: 'Canopy Truffle Pasta',
              description: 'Creamy truffle pasta, indulgent and rich, crafted for candlelit conversations',
              price: 520,
              sizeVariant: 'Regular',
              emoji: '🍝',
              imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 1,
            },
            {
              name: 'Woodfired Herb Flatbread',
              description: 'Crisp woodfired crust with herbed butter, roasted garlic, and melted cheese',
              price: 430,
              sizeVariant: 'Regular',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
            {
              name: 'Sunset Sizzler Bowl',
              description: 'Fire-grilled vegetables and smoky glaze served hot as twilight settles in',
              price: 480,
              sizeVariant: 'Regular',
              emoji: '🔥',
              imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: bigTreeRestaurant.id,
        name: 'Evening Indulgence',
        emoji: '✨',
        displayOrder: 3,
        dishes: {
          create: [
            {
              name: 'Candlelight Fondue Plate',
              description: 'Molten cheese, toasted bites, and warm spice notes built for date-night sharing',
              price: 590,
              sizeVariant: 'Regular',
              emoji: '🧀',
              imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Rose Citrus Cooler',
              description: 'Floral, bright, and sparkling - the kind of drink that lights up golden hour',
              price: 260,
              sizeVariant: 'Regular',
              emoji: '🍹',
              imageUrl: 'https://images.unsplash.com/photo-1461823385004-d7660947a7c0?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Lavender Lemon Fizz',
              description: 'Citrus lift with lavender aroma, crisp and romantic under the night lights',
              price: 250,
              sizeVariant: 'Regular',
              emoji: '🍋',
              imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6cf7?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: bigTreeRestaurant.id,
        name: 'Sweet Escape',
        emoji: '🍰',
        displayOrder: 4,
        dishes: {
          create: [
            {
              name: 'Caramel Cloud Cheesecake',
              description: 'Silky caramel cheesecake with airy cream, made for celebratory spoons',
              price: 320,
              sizeVariant: 'Regular',
              emoji: '🍰',
              imageUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Ember Chocolate Torte',
              description: 'Deep dark chocolate with warm ganache, dramatic and indulgent',
              price: 340,
              sizeVariant: 'Regular',
              emoji: '🍫',
              imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    const qissaTenantId = randomUUID();

    const qissaRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'qissa-cafe' },
      update: {
        name: 'Qissa Cafe',
        description: 'Stories, slow sips & plates worth lingering over',
      },
      create: {
        id: qissaTenantId,
        tenantId: qissaTenantId,
        name: 'Qissa Cafe',
        slug: 'qissa-cafe',
        description: 'Stories, slow sips & plates worth lingering over',
        theme: {
          create: {
            primaryColor: '#f4a261',
            secondaryColor: '#e76f51',
            backgroundColor: '#264653',
            textColor: '#e9c46a',
          },
        },
      },
    });

    await prisma.category.deleteMany({
      where: { restaurantId: qissaRestaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: qissaRestaurant.id,
        name: 'Coffee',
        emoji: '☕',
        displayOrder: 1,
        dishes: {
          create: [
            {
              name: 'Qissa House Brew',
              description: 'Our signature pour — chocolatey, rounded, and made for long conversations',
              price: 149,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Orange Cold Brew',
              description: 'Bright citrus oils steeped overnight into a silky cold brew — a Bhilai favourite',
              price: 189,
              sizeVariant: 'Regular',
              emoji: '🧊',
              imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Terracotta Cappuccino',
              description: 'Velvety microfoam over a double shot — named after our clay-toned walls',
              price: 169,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: qissaRestaurant.id,
        name: 'Pizza',
        emoji: '🍕',
        displayOrder: 2,
        dishes: {
          create: [
            {
              name: 'Vero Margherita',
              description: 'San Marzano-style sauce, fior di latte, and torn basil on a blistered crust',
              price: 299,
              sizeVariant: 'Regular',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Qissa Special',
              description: 'Our house pie — roasted peppers, olives, corn, and smoked gouda',
              price: 349,
              sizeVariant: 'Regular',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: qissaRestaurant.id,
        name: 'Burgers',
        emoji: '🍔',
        displayOrder: 3,
        dishes: {
          create: [
            {
              name: 'Junwani Veg Stack',
              description: 'Crisp potato-chickpea patty, house aioli, lettuce, and pickled onion',
              price: 249,
              sizeVariant: 'Regular',
              emoji: '🍔',
              imageUrl: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Smoked Chicken Burger',
              description: 'Slow-smoked chicken, cheddar, and chipotle mayo in a toasted brioche',
              price: 299,
              sizeVariant: 'Regular',
              emoji: '🍔',
              imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: qissaRestaurant.id,
        name: 'Desserts',
        emoji: '🍰',
        displayOrder: 4,
        dishes: {
          create: [
            {
              name: 'Warm Chocolate Lava',
              description: 'Molten centre, vanilla dust, and a scoop of gelato',
              price: 219,
              sizeVariant: 'Regular',
              emoji: '🍫',
              imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Basque Cheesecake Slice',
              description: 'Burnished top, creamy middle — quiet luxury on a plate',
              price: 199,
              sizeVariant: 'Regular',
              emoji: '🍰',
              imageUrl: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    const hamoniTenantId = randomUUID();

    const hamoniRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'hamoni-cafe' },
      update: {
        name: 'Hamoni Cafe',
        description: 'Cafe by the Greens',
      },
      create: {
        id: hamoniTenantId,
        tenantId: hamoniTenantId,
        name: 'Hamoni Cafe',
        slug: 'hamoni-cafe',
        description: 'Cafe by the Greens',
        theme: {
          create: {
            primaryColor: '#cdb4db',
            secondaryColor: '#ffc8dd',
            backgroundColor: '#5c4d7d',
            textColor: '#fff0f3',
          },
        },
      },
    });

    await prisma.category.deleteMany({
      where: { restaurantId: hamoniRestaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: hamoniRestaurant.id,
        name: 'Pebble Starters',
        emoji: '🥗',
        displayOrder: 1,
        dishes: {
          create: [
            {
              name: 'Fairway Loaded Nachos',
              description: 'Crisp nachos stacked with melted cheese, beans, fresh salsa, and smoky jalapeno drizzle',
              price: 360,
              sizeVariant: 'Regular',
              emoji: '🧀',
              imageUrl: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Teakwood Mezze Platter',
              description: 'Hummus, herbed dip, marinated olives, and warm pita for a relaxed patio start',
              price: 410,
              sizeVariant: 'Regular',
              emoji: '🥙',
              imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 2,
            },
            {
              name: 'Honey Chilli Potato Basket',
              description: 'Golden crisp fries tossed in sticky honey-chilli glaze with toasted sesame',
              price: 320,
              sizeVariant: 'Regular',
              emoji: '🍟',
              imageUrl: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: hamoniRestaurant.id,
        name: 'Clubhouse Mains',
        emoji: '🍽️',
        displayOrder: 2,
        dishes: {
          create: [
            {
              name: 'Clubhouse Peri Peri Pizza',
              description: 'Fiery peri-peri sauce, roasted vegetables, and bubbling mozzarella on crisp crust',
              price: 520,
              sizeVariant: 'Regular',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 1,
            },
            {
              name: 'Green Course Pasta',
              description: 'Creamy garlic pasta with basil, roasted peppers, and a gentle parmesan finish',
              price: 540,
              sizeVariant: 'Regular',
              emoji: '🍝',
              imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
            {
              name: 'Greenside Sizzler Bowl',
              description: 'Char-grilled vegetables, herbed rice, and smoky sauce served sizzling hot',
              price: 560,
              sizeVariant: 'Regular',
              emoji: '🔥',
              imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: hamoniRestaurant.id,
        name: 'Sweet Finishes',
        emoji: '🍰',
        displayOrder: 3,
        dishes: {
          create: [
            {
              name: 'Caramel Brownie Stack',
              description: 'Warm brownie layered with caramel drizzle and vanilla cream for a cozy finish',
              price: 320,
              sizeVariant: 'Regular',
              emoji: '🍫',
              imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Vanilla Waffle Crunch',
              description: 'Golden waffles, vanilla cream, and nutty crunch made for long evening chats',
              price: 340,
              sizeVariant: 'Regular',
              emoji: '🧇',
              imageUrl: 'https://images.unsplash.com/photo-1562376552-0d160a2f35f7?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: hamoniRestaurant.id,
        name: 'Cafe Sips',
        emoji: '☕',
        displayOrder: 4,
        dishes: {
          create: [
            {
              name: 'Iced Hazelnut Latte',
              description: 'Nutty espresso over ice with silky milk and a smooth roasted finish',
              price: 260,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Mint Lime Spritzer',
              description: 'Chilled citrus and mint cooler that pairs perfectly with open-air afternoons',
              price: 240,
              sizeVariant: 'Regular',
              emoji: '🍋',
              imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6cf7?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Cold Coffee Float',
              description: 'Classic cold coffee with vanilla scoop and cocoa dust for a nostalgic cafe vibe',
              price: 280,
              sizeVariant: 'Regular',
              emoji: '🥤',
              imageUrl: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    const guftaguTenantId = randomUUID();

    const guftaguRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'guftagu-cafe' },
      update: {
        name: 'Guftagu Cafe',
        description: 'Brewed slow, meant for long conversations',
      },
      create: {
        id: guftaguTenantId,
        tenantId: guftaguTenantId,
        name: 'Guftagu Cafe',
        slug: 'guftagu-cafe',
        description: 'Brewed slow, meant for long conversations',
        theme: {
          create: {
            primaryColor: '#e9c46a',
            secondaryColor: '#f4a261',
            backgroundColor: '#2a9d8f',
            textColor: '#264653',
          },
        },
      },
    });

    await prisma.category.deleteMany({
      where: { restaurantId: guftaguRestaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: guftaguRestaurant.id,
        name: 'Whisper Starters',
        emoji: '🌙',
        displayOrder: 1,
        dishes: {
          create: [
            {
              name: 'Midnight Masala Fries',
              description: 'Crisp potato fries dusted with smoky masala, fresh herbs, and a squeeze of lime',
              price: 295,
              sizeVariant: 'Regular',
              emoji: '🍟',
              imageUrl: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Smoky Paneer Toast',
              description: 'Toasted sourdough layered with smoky paneer mash and pickled onion crunch',
              price: 340,
              sizeVariant: 'Regular',
              emoji: '🥪',
              imageUrl: 'https://images.unsplash.com/photo-1529059997568-3d847b1154f0?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: guftaguRestaurant.id,
        name: 'Conversation Plates',
        emoji: '🍽️',
        displayOrder: 2,
        dishes: {
          create: [
            {
              name: 'Guftagu Tandoori Pizza',
              description: 'Charred crust with tandoori sauce, roasted peppers, and molten mozzarella',
              price: 540,
              sizeVariant: 'Regular',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 1,
            },
            {
              name: 'Honey Chilli Momo Bowl',
              description: 'Pan-seared momos glazed in honey chilli with sesame and spring onion',
              price: 395,
              sizeVariant: 'Regular',
              emoji: '🥟',
              imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
            {
              name: 'Kadhai Penne',
              description: 'Penne tossed in a spicy kadhai tomato reduction with bell peppers and basil',
              price: 460,
              sizeVariant: 'Regular',
              emoji: '🍝',
              imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: guftaguRestaurant.id,
        name: 'Sweet Notes',
        emoji: '🍮',
        displayOrder: 3,
        dishes: {
          create: [
            {
              name: 'Caramel Bun Maska',
              description: 'Warm bun-butter with salted caramel glaze and toasted almond crumbs',
              price: 250,
              sizeVariant: 'Regular',
              emoji: '🍮',
              imageUrl: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Dark Choco Lava Cup',
              description: 'Rich dark chocolate cake with molten center, served warm and aromatic',
              price: 320,
              sizeVariant: 'Regular',
              emoji: '🍫',
              imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: guftaguRestaurant.id,
        name: 'Night Sips',
        emoji: '☕',
        displayOrder: 4,
        dishes: {
          create: [
            {
              name: 'Conversation Cold Coffee',
              description: 'Slow-brew coffee shaken with cream and cocoa for a smooth evening lift',
              price: 280,
              sizeVariant: 'Regular',
              emoji: '🥤',
              imageUrl: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Burgundy Berry Cooler',
              description: 'Mixed berries, citrus, and basil with sparkling water and deep ruby notes',
              price: 270,
              sizeVariant: 'Regular',
              emoji: '🍹',
              imageUrl: 'https://images.unsplash.com/photo-1461823385004-d7660947a7c0?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Velvet Mocha',
              description: 'Dark espresso, cocoa, and steamed milk topped with soft cream foam',
              price: 295,
              sizeVariant: 'Regular',
              emoji: '☕',
              imageUrl: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
          ],
        },
      },
    });

    const beerCafeTenantId = randomUUID();

    const beerCafeRestaurant = await prisma.restaurant.upsert({
      where: { slug: 'the-beer-cafe' },
      update: {
        name: 'The Beer Cafe',
        description: 'Corporate chill meets social drinking',
      },
      create: {
        id: beerCafeTenantId,
        tenantId: beerCafeTenantId,
        name: 'The Beer Cafe',
        slug: 'the-beer-cafe',
        description: 'Corporate chill meets social drinking',
        theme: {
          create: {
            primaryColor: '#fca311',
            secondaryColor: '#14213d',
            backgroundColor: '#000000',
            textColor: '#ffffff',
          },
        },
      },
    });

    await prisma.category.deleteMany({
      where: { restaurantId: beerCafeRestaurant.id },
    });

    await prisma.category.create({
      data: {
        restaurantId: beerCafeRestaurant.id,
        name: 'Chill Beers',
        emoji: '🍻',
        displayOrder: 1,
        dishes: {
          create: [
            {
              name: 'After Work Lager Pitcher',
              description: 'Easy-drinking lager pitcher built for post-office unwind sessions',
              price: 790,
              sizeVariant: 'Pitcher',
              emoji: '🍺',
              imageUrl: '/Beercafe/After%20work%20lager.jpg',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Crisp Belgian Wheat',
              description: 'Light, citrusy wheat beer that keeps conversations smooth and easy',
              price: 360,
              sizeVariant: 'Pint',
              emoji: '🍺',
              imageUrl: 'https://images.unsplash.com/photo-1575367439058-6096bb9cf5e2?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Strong Malt Tower',
              description: 'Bold malt-forward beer tower for bigger tables and longer rounds',
              price: 1490,
              sizeVariant: 'Tower',
              emoji: '🍺',
              imageUrl: '/Beercafe/Strong%20malt%20tower.jpg',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
            {
              name: 'Global Beer Flight',
              description: 'Four pours, global styles, made for social sampling with your group',
              price: 690,
              sizeVariant: 'Flight',
              emoji: '🍺',
              imageUrl: '/Beercafe/Global%20Beer%20Flight.jpg',
              modelUrl: '/models/coffee.glb',
              displayOrder: 4,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: beerCafeRestaurant.id,
        name: 'Bar Snacks',
        emoji: '🍟',
        displayOrder: 2,
        dishes: {
          create: [
            {
              name: 'Corporate Chilli Garlic Fries',
              description: 'Crispy fries tossed in garlic-chilli seasoning with a smoky dip',
              price: 290,
              sizeVariant: 'Regular',
              emoji: '🍟',
              imageUrl: 'https://images.unsplash.com/photo-1518013431117-eb1465fa5752?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 1,
            },
            {
              name: 'Office Escape Nachos',
              description: 'Loaded nachos with cheese, jalapenos, salsa, and creamy drizzle',
              price: 420,
              sizeVariant: 'Regular',
              emoji: '🧀',
              imageUrl: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 2,
            },
            {
              name: 'Paneer Popcorn Basket',
              description: 'Crunchy paneer bites with peri-peri dust and mustard aioli',
              price: 390,
              sizeVariant: 'Regular',
              emoji: '🥙',
              imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 3,
            },
            {
              name: 'Weekend Wing Bucket',
              description: 'Tossed wings in hot glaze, ideal for loud tables and repeated rounds',
              price: 520,
              sizeVariant: 'Regular',
              emoji: '🍗',
              imageUrl: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 4,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: beerCafeRestaurant.id,
        name: 'Party Combos',
        emoji: '🥳',
        displayOrder: 3,
        dishes: {
          create: [
            {
              name: 'Pitcher And Platter Combo',
              description: 'One lager pitcher plus loaded snack platter for quick team ordering',
              price: 1190,
              sizeVariant: 'Combo',
              emoji: '🥳',
              imageUrl: '/Beercafe/Pitcher%20and%20Platter.jpg',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 1,
            },
            {
              name: 'Loaded Barbecue Pizza',
              description: 'Smoky barbecue pizza with roasted veg and stretchy mozzarella',
              price: 560,
              sizeVariant: 'Large',
              emoji: '🍕',
              imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 2,
            },
            {
              name: 'Spicy Tandoori Pizza',
              description: 'Tandoori-spiced sauce, onions, capsicum, and spicy cheese pull',
              price: 590,
              sizeVariant: 'Large',
              emoji: '🍕',
              imageUrl: '/Beercafe/Spicy%20Tandoori%20Pizza.jpg',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 3,
            },
            {
              name: 'Music Night Mezze Platter',
              description: 'Mixed bites and dips crafted for group grazing during long catch-ups',
              price: 640,
              sizeVariant: 'Platter',
              emoji: '🍽️',
              imageUrl: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzal.glb',
              displayOrder: 4,
            },
          ],
        },
      },
    });

    await prisma.category.create({
      data: {
        restaurantId: beerCafeRestaurant.id,
        name: 'Social Sips',
        emoji: '🍹',
        displayOrder: 4,
        dishes: {
          create: [
            {
              name: 'Electric Ginger Fizz',
              description: 'Ginger-citrus mocktail with a bright finish and party-lounge attitude',
              price: 290,
              sizeVariant: 'Regular',
              emoji: '🍹',
              imageUrl: 'https://images.unsplash.com/photo-1461823385004-d7660947a7c0?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/coffee.glb',
              displayOrder: 1,
            },
            {
              name: 'Citrus Mint Cooler',
              description: 'Fresh lime and mint cooler that pairs with beer and spicy snacks',
              price: 250,
              sizeVariant: 'Regular',
              emoji: '🍋',
              imageUrl: '/Beercafe/Citrus%20Mint%20Cooler.jpg',
              modelUrl: '/models/coffee.glb',
              displayOrder: 2,
            },
            {
              name: 'Blackcurrant Spark',
              description: 'Sweet-tangy blackcurrant highball for easy social sipping',
              price: 270,
              sizeVariant: 'Regular',
              emoji: '🥤',
              imageUrl: '/Beercafe/Blackcurrant%20Spark.jpg',
              modelUrl: '/models/coffee.glb',
              displayOrder: 3,
            },
            {
              name: 'Quick Bite Chicken Sliders',
              description: 'Two mini chicken sliders for quick hunger during round one drinks',
              price: 360,
              sizeVariant: 'Regular',
              emoji: '🍔',
              imageUrl: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=300&q=80',
              modelUrl: '/models/mpizzar.glb',
              displayOrder: 4,
            },
          ],
        },
      },
    });

    console.log('Seed complete.');
    console.log(`Bloom Cafe ID: ${bloomRestaurant.id}`);
    console.log(`ZOCA Cafe ID: ${zocaRestaurant.id}`);
    console.log(`Thamel Cafe ID: ${thamelRestaurant.id}`);
    console.log(`Calm Cup Cafe ID: ${calmCupRestaurant.id}`);
    console.log(`Big Tree Cafe ID: ${bigTreeRestaurant.id}`);
    console.log(`Hamoni Cafe ID: ${hamoniRestaurant.id}`);
    console.log(`Guftagu Cafe ID: ${guftaguRestaurant.id}`);
    console.log(`The Beer Cafe ID: ${beerCafeRestaurant.id}`);
    console.log(`Qissa Cafe ID: ${qissaRestaurant.id}`);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
