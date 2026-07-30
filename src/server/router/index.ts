import { router } from '../trpc';
import { restaurantRouter } from './restaurant';
import { menuRouter } from './menu';
import { analyticsRouter } from './analytics';

export const appRouter = router({
  restaurant: restaurantRouter,
  menu: menuRouter,
  analytics: analyticsRouter,
});

export type AppRouter = typeof appRouter;
