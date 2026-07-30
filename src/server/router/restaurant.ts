import { z } from 'zod';
import { publicProcedure } from '../trpc';

export const restaurantRouter = {
  getAll: publicProcedure.query(async ({ ctx }) => {
    return ctx.prisma.restaurant.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }),

  getBySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.restaurant.findUnique({
        where: { slug: input.slug },
        include: {
          theme: true,
        },
      });
    }),
};
