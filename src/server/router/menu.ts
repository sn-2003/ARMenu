import { z } from 'zod';
import { publicProcedure } from '../trpc';

export const menuRouter = {
  getByRestaurantId: publicProcedure
    .input(z.object({ restaurantId: z.string() }))
    .query(async ({ ctx, input }) => {
      const restaurant = await ctx.prisma.restaurant.findUnique({
        where: { id: input.restaurantId },
        include: {
          categories: {
            include: {
              dishes: {
                orderBy: { displayOrder: 'asc' },
              },
            },
            orderBy: { displayOrder: 'asc' },
          },
          moods: true,
          pairings: true,
        },
      });

      if (!restaurant) {
        throw new Error('Restaurant not found');
      }

      return {
        restaurant: {
          id: restaurant.id,
          name: restaurant.name,
          description: restaurant.description,
          logoUrl: restaurant.logoUrl,
          theme: restaurant.theme,
        },
        categories: restaurant.categories,
        moods: restaurant.moods,
        pairings: restaurant.pairings,
      };
    }),
};
