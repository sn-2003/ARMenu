import { prisma } from '../../src/lib/prisma.ts';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const restaurants = await prisma.restaurant.findMany({
      orderBy: { id: 'asc' },
    });
    return res.status(200).json(restaurants);
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    return res.status(500).json({ error: 'Failed to fetch restaurants' });
  }
}
