import { prisma } from '../../lib/prisma.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const dishId = Number.parseInt(req.query.dishId, 10);
  if (Number.isNaN(dishId)) {
    return res.status(400).json({ error: 'Invalid dish id' });
  }

  try {
    const dish = await prisma.dish.findUnique({
      where: { id: dishId },
    });

    if (!dish) {
      return res.status(404).json({ error: 'Dish not found' });
    }

    return res.status(200).json(dish);
  } catch (error) {
    console.error('Error fetching dish:', error);
    return res.status(500).json({ error: 'Failed to fetch dish' });
  }
}
