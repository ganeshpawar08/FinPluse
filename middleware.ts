// middleware.ts ke andar short-circuit bypass
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Temporary Dev Bypass: Saare routes allow kar do
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};