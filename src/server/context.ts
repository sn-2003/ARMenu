import { prisma } from '@/lib/prisma';

export async function createContext() {
  return {
    prisma,
    session: null,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;
