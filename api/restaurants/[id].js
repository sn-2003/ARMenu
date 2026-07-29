import { prisma } from '../../src/lib/prisma.ts';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const id = Number.parseInt(req.query.id, 10);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: 'Invalid restaurant id' });
  }

  try {
    const restaurant = await prisma.restaurant.findUnique({
      where: { id },
    });

    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    return res.status(200).json(restaurant);
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    return res.status(500).json({ error: 'Failed to fetch restaurant' });
  }
}
