import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ restaurantId: string }> }
) {
  const { restaurantId } = await params;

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
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
    }

    const menu = restaurant.categories.map((cat: any) => ({
      id: cat.id,
      name: cat.name,
      emoji: cat.emoji,
      dishes: cat.dishes.map((dish: any) => ({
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

    const response = NextResponse.json(
      { restaurant: { name: restaurant.name, description: restaurant.description }, menu }
    );
    response.headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    response.headers.set('CDN-Cache-Control', 'public, s-maxage=3600');
    
    return response;
  } catch (error) {
    console.error('Error fetching menu:', error);
    return NextResponse.json({ error: 'Failed to fetch menu' }, { status: 500 });
  }
}
