import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    
    const response = NextResponse.json({ status: 'ok', database: 'connected' });
    response.headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
    
    return response;
  } catch (error) {
    return NextResponse.json({ status: 'error', database: 'disconnected' }, { status: 500 });
  }
}
