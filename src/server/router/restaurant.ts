import { z } from 'zod';
import { publicProcedure, protectedProcedure } from '../trpc';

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

  create: protectedProcedure
    .input(
      z.object({
        name: z.string(),
        slug: z.string(),
        description: z.string().optional(),
        logoUrl: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const tenantId = crypto.randomUUID();
      
      return ctx.prisma.restaurant.create({
        data: {
          ...input,
          tenantId,
          theme: {
            create: {},
          },
        },
      });
    }),
};
