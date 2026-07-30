import { z } from 'zod';
import { publicProcedure, protectedProcedure } from '../trpc';

export const menuRouter = {
  getByRestaurantId: publicProcedure
    .input(z.object({ restaurantId: z.string() }))
    .query(async ({ ctx, input }) => {
      const restaurant = await ctx.prisma.restaurant.findUnique({
        where: { id: input.restaurantId },
        include: {
          theme: true,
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

  // Category CRUD Operations
  createCategory: protectedProcedure
    .input(z.object({
      restaurantId: z.string(),
      name: z.string().min(1),
      emoji: z.string().optional(),
      parentId: z.number().optional(),
      displayOrder: z.number().default(0),
    }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.category.create({
        data: {
          restaurantId: input.restaurantId,
          name: input.name,
          emoji: input.emoji,
          parentId: input.parentId,
          displayOrder: input.displayOrder,
        },
      });
    }),

  updateCategory: protectedProcedure
    .input(z.object({
      id: z.number(),
      name: z.string().min(1).optional(),
      emoji: z.string().optional(),
      parentId: z.number().optional(),
      displayOrder: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.category.update({
        where: { id: input.id },
        data: {
          name: input.name,
          emoji: input.emoji,
          parentId: input.parentId,
          displayOrder: input.displayOrder,
        },
      });
    }),

  deleteCategory: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.category.delete({
        where: { id: input.id },
      });
    }),

  // Dish CRUD Operations
  createDish: protectedProcedure
    .input(z.object({
      categoryId: z.number(),
      name: z.string().min(1),
      description: z.string().optional(),
      price: z.number().positive(),
      sizeVariant: z.string().optional(),
      emoji: z.string().optional(),
      imageUrl: z.string().optional(),
      modelUrl: z.string().optional(),
      displayOrder: z.number().default(0),
    }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.dish.create({
        data: {
          categoryId: input.categoryId,
          name: input.name,
          description: input.description,
          price: input.price,
          sizeVariant: input.sizeVariant,
          emoji: input.emoji,
          imageUrl: input.imageUrl,
          modelUrl: input.modelUrl,
          displayOrder: input.displayOrder,
        },
      });
    }),

  updateDish: protectedProcedure
    .input(z.object({
      id: z.number(),
      categoryId: z.number().optional(),
      name: z.string().min(1).optional(),
      description: z.string().optional(),
      price: z.number().positive().optional(),
      sizeVariant: z.string().optional(),
      emoji: z.string().optional(),
      imageUrl: z.string().optional(),
      modelUrl: z.string().optional(),
      displayOrder: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.dish.update({
        where: { id: input.id },
        data: {
          categoryId: input.categoryId,
          name: input.name,
          description: input.description,
          price: input.price,
          sizeVariant: input.sizeVariant,
          emoji: input.emoji,
          imageUrl: input.imageUrl,
          modelUrl: input.modelUrl,
          displayOrder: input.displayOrder,
        },
      });
    }),

  deleteDish: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.dish.delete({
        where: { id: input.id },
      });
    }),

  // Get categories with subcategories for a restaurant
  getCategoriesByRestaurant: protectedProcedure
    .input(z.object({ restaurantId: z.string() }))
    .query(async ({ ctx, input }) => {
      return ctx.prisma.category.findMany({
        where: { restaurantId: input.restaurantId },
        include: {
          children: true,
          dishes: {
            orderBy: { displayOrder: 'asc' },
          },
        },
        orderBy: { displayOrder: 'asc' },
      });
    }),
};
