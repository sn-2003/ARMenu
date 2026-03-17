import { prisma } from '../../lib/prisma.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const restaurantId = Number.parseInt(req.query.restaurantId, 10);
  if (Number.isNaN(restaurantId)) {
    return res.status(400).json({ error: 'Invalid restaurant id' });
  }

  try {
    const categories = await prisma.category.findMany({
      where: { restaurantId },
      include: {
        dishes: {
          orderBy: { displayOrder: 'asc' },
        },
      },
      orderBy: { displayOrder: 'asc' },
    });

    if (categories.length === 0) {
      return res.status(404).json({ error: 'Restaurant or menu not found' });
    }

    const menu = categories.map((cat) => ({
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
        emoji: dish.emoji,
      })),
    }));

    return res.status(200).json(menu);
  } catch (error) {
    console.error('Error fetching menu:', error);
    return res.status(500).json({ error: 'Failed to fetch menu' });
  }
}
