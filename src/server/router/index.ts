import { router } from '../trpc';
import { restaurantRouter } from './restaurant';
import { menuRouter } from './menu';

export const appRouter = router({
  restaurant: restaurantRouter,
  menu: menuRouter,
});

export type AppRouter = typeof appRouter;
