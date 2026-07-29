import { prisma } from '../../src/lib/prisma.ts';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const restaurantId = Number.parseInt(req.query.restaurantId, 10);
  if (Number.isNaN(restaurantId)) {
    return res.status(400).json({ error: 'Invalid restaurant id' });
  }

  try {
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId },
      include: {
        categories: {
          include: {
            dishes: { orderBy: { displayOrder: 'asc' } },
          },
          orderBy: { displayOrder: 'asc' },
        },
      },
    });

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    const menu = restaurant.categories.map((cat) => ({
      id: cat.id,
      name: cat.name,
      emoji: cat.emoji,
      dishes: cat.dishes.map((dish) => ({
        id: dish.id,
        name: dish.name,
        description: dish.description,
        price: dish.price.toString(),
        size_variant: dish.sizeVariant,
        model_url: dish.modelUrl,
        image_url: dish.imageUrl,
        emoji: dish.emoji,
      })),
    }));

    return res.status(200).json({ restaurant: { name: restaurant.name, description: restaurant.description }, menu });
  } catch (error) {
    console.error('Error fetching menu:', error);
    return res.status(500).json({ error: 'Failed to fetch menu' });
  }
}
