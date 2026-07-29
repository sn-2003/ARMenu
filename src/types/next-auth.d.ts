import { DefaultSession } from 'next-auth';

declare module 'next-auth' {
  interface Session {
    user: {
      id: string;
      restaurantId: string;
    } & DefaultSession['user'];
  }

  interface User {
    restaurantId: string;
  }
}
