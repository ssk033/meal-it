import { getToken } from 'next-auth/jwt';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getAuthSecret } from '@/lib/auth-secret';

export async function middleware(request: NextRequest) {
  const secret = getAuthSecret() || '';
  const token = await getToken({ req: request, secret });
  const isLoggedIn = !!token;

  const path = request.nextUrl.pathname;

  const authRequiredPaths = ['/dashboard', '/meal-plan', '/settings', '/profile'];
  const isAuthRequired = authRequiredPaths.some((p) => path.startsWith(p));

  const authPaths = [
    '/auth/login',
    '/auth/register',
    '/auth/forgot-password',
    '/auth/reset-password',
  ];
  const isAuthPath = authPaths.some((p) => path === p);

  if (isAuthRequired && !isLoggedIn) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  if (isAuthPath && isLoggedIn) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/meal-plan/:path*',
    '/settings/:path*',
    '/profile/:path*',
    '/auth/login',
    '/auth/register',
    '/auth/forgot-password',
    '/auth/reset-password',
  ],
};
