import { z } from 'zod';
import { publicProcedure } from '../trpc';

export const analyticsRouter = {
  // Track menu view
  trackMenuView: publicProcedure
    .input(z.object({
      restaurantId: z.string(),
      sessionId: z.string(),
      deviceType: z.string().optional(),
      referrer: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.menuView.create({
        data: {
          restaurantId: input.restaurantId,
          sessionId: input.sessionId,
          deviceType: input.deviceType,
          referrer: input.referrer,
        },
      });
    }),

  // Update menu view duration
  updateMenuViewDuration: publicProcedure
    .input(z.object({
      sessionId: z.string(),
      viewDuration: z.number(),
    }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.menuView.updateMany({
        where: { sessionId: input.sessionId },
        data: { viewDuration: input.viewDuration },
      });
    }),

  // Track dish view
  trackDishView: publicProcedure
    .input(z.object({
      restaurantId: z.string(),
      dishId: z.number(),
      dishName: z.string(),
      categoryId: z.number().optional(),
      categoryName: z.string().optional(),
      sessionId: z.string(),
      addedToCart: z.boolean().default(false),
    }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.dishView.create({
        data: {
          restaurantId: input.restaurantId,
          dishId: input.dishId,
          dishName: input.dishName,
          categoryId: input.categoryId,
          categoryName: input.categoryName,
          sessionId: input.sessionId,
          addedToCart: input.addedToCart,
        },
      });
    }),

  // Update dish view duration
  updateDishViewDuration: publicProcedure
    .input(z.object({
      id: z.string(),
      viewDuration: z.number(),
    }))
    .mutation(async ({ ctx, input }) => {
      return ctx.prisma.dishView.update({
        where: { id: input.id },
        data: { viewDuration: input.viewDuration },
      });
    }),

  // Track category view
  trackCategoryView: publicProcedure
    .input(z.object({
      restaurantId: z.string(),
      categoryId: z.number(),
      categoryName: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      return ctx.prisma.categoryView.upsert({
        where: {
          restaurantId_categoryId_viewedAt: {
            restaurantId: input.restaurantId,
            categoryId: input.categoryId,
            viewedAt: today,
          },
        },
        update: {
          viewCount: { increment: 1 },
        },
        create: {
          restaurantId: input.restaurantId,
          categoryId: input.categoryId,
          categoryName: input.categoryName,
          viewedAt: today,
        },
      });
    }),

  // Get restaurant analytics
  getRestaurantAnalytics: publicProcedure
    .input(z.object({
      restaurantId: z.string(),
      days: z.number().default(7),
    }))
    .query(async ({ ctx, input }) => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - input.days);

      const menuViews = await ctx.prisma.menuView.findMany({
        where: {
          restaurantId: input.restaurantId,
          viewedAt: { gte: startDate },
        },
      });

      const dishViews = await ctx.prisma.dishView.findMany({
        where: {
          restaurantId: input.restaurantId,
          viewedAt: { gte: startDate },
        },
      });

      const categoryViews = await ctx.prisma.categoryView.findMany({
        where: {
          restaurantId: input.restaurantId,
          viewedAt: { gte: startDate },
        },
      });

      const totalMenuViews = menuViews.length;
      const totalDishViews = dishViews.length;
      const avgEngagementTime = menuViews.length > 0 
        ? Math.round(menuViews.reduce((sum, v) => sum + v.viewDuration, 0) / menuViews.length)
        : 0;

      // Popular items
      const dishViewCounts = dishViews.reduce((acc, view) => {
        acc[view.dishId] = (acc[view.dishId] || 0) + 1;
        return acc;
      }, {} as Record<number, number>);

      const popularItems = Object.entries(dishViewCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 10)
        .map(([dishId, viewCount]) => ({
          dishId: parseInt(dishId),
          dishName: dishViews.find(v => v.dishId === parseInt(dishId))?.dishName || '',
          viewCount,
        }));

      // Least interacted items
      const leastInteracted = Object.entries(dishViewCounts)
        .sort(([, a], [, b]) => a - b)
        .slice(0, 5)
        .map(([dishId, viewCount]) => ({
          dishId: parseInt(dishId),
          dishName: dishViews.find(v => v.dishId === parseInt(dishId))?.dishName || '',
          viewCount,
        }));

      // Category performance
      const categoryPerformance = categoryViews.map(cat => ({
        categoryId: cat.categoryId,
        categoryName: cat.categoryName,
        viewCount: cat.viewCount,
      })).sort((a, b) => b.viewCount - a.viewCount);

      // Peak times
      const hourlyViews = menuViews.reduce((acc, view) => {
        const hour = new Date(view.viewedAt).getHours();
        acc[hour] = (acc[hour] || 0) + 1;
        return acc;
      }, {} as Record<number, number>);

      const peakTimes = Object.entries(hourlyViews)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 5)
        .map(([hour, count]) => ({
          hour: parseInt(hour),
          count,
          label: `${parseInt(hour)}:00`,
        }));

      // Cart analytics
      const cartAdditions = dishViews.filter(v => v.addedToCart).length;
      const cartAdditionRate = totalDishViews > 0 
        ? Math.round((cartAdditions / totalDishViews) * 100)
        : 0;

      return {
        totalMenuViews,
        totalDishViews,
        avgEngagementTime,
        popularItems,
        leastInteracted,
        categoryPerformance,
        peakTimes,
        cartAdditions,
        cartAdditionRate,
      };
    }),

  // Get popular items
  getPopularItems: publicProcedure
    .input(z.object({
      restaurantId: z.string(),
      limit: z.number().default(10),
      days: z.number().default(7),
    }))
    .query(async ({ ctx, input }) => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - input.days);

      const dishViews = await ctx.prisma.dishView.findMany({
        where: {
          restaurantId: input.restaurantId,
          viewedAt: { gte: startDate },
        },
      });

      const dishViewCounts = dishViews.reduce((acc, view) => {
        acc[view.dishId] = (acc[view.dishId] || 0) + 1;
        return acc;
      }, {} as Record<number, number>);

      return Object.entries(dishViewCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, input.limit)
        .map(([dishId, viewCount]) => ({
          dishId: parseInt(dishId),
          dishName: dishViews.find(v => v.dishId === parseInt(dishId))?.dishName || '',
          viewCount,
        }));
    }),

  // Get least interacted items
  getLeastInteractedItems: publicProcedure
    .input(z.object({
      restaurantId: z.string(),
      limit: z.number().default(5),
      days: z.number().default(7),
    }))
    .query(async ({ ctx, input }) => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - input.days);

      const dishViews = await ctx.prisma.dishView.findMany({
        where: {
          restaurantId: input.restaurantId,
          viewedAt: { gte: startDate },
        },
      });

      const dishViewCounts = dishViews.reduce((acc, view) => {
        acc[view.dishId] = (acc[view.dishId] || 0) + 1;
        return acc;
      }, {} as Record<number, number>);

      return Object.entries(dishViewCounts)
        .sort(([, a], [, b]) => a - b)
        .slice(0, input.limit)
        .map(([dishId, viewCount]) => ({
          dishId: parseInt(dishId),
          dishName: dishViews.find(v => v.dishId === parseInt(dishId))?.dishName || '',
          viewCount,
        }));
    }),

  // Get category performance
  getCategoryPerformance: publicProcedure
    .input(z.object({
      restaurantId: z.string(),
      days: z.number().default(7),
    }))
    .query(async ({ ctx, input }) => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - input.days);

      const categoryViews = await ctx.prisma.categoryView.findMany({
        where: {
          restaurantId: input.restaurantId,
          viewedAt: { gte: startDate },
        },
      });

      return categoryViews.map(cat => ({
        categoryId: cat.categoryId,
        categoryName: cat.categoryName,
        viewCount: cat.viewCount,
      })).sort((a, b) => b.viewCount - a.viewCount);
    }),

  // Get peak times
  getPeakTimes: publicProcedure
    .input(z.object({
      restaurantId: z.string(),
      days: z.number().default(7),
    }))
    .query(async ({ ctx, input }) => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - input.days);

      const menuViews = await ctx.prisma.menuView.findMany({
        where: {
          restaurantId: input.restaurantId,
          viewedAt: { gte: startDate },
        },
      });

      const hourlyViews = menuViews.reduce((acc, view) => {
        const hour = new Date(view.viewedAt).getHours();
        acc[hour] = (acc[hour] || 0) + 1;
        return acc;
      }, {} as Record<number, number>);

      return Object.entries(hourlyViews)
        .sort(([, a], [, b]) => b - a)
        .map(([hour, count]) => ({
          hour: parseInt(hour),
          count,
          label: `${parseInt(hour)}:00`,
        }));
    }),
};
