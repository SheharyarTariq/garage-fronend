import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { routes } from '@/lib/utils/routes';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get('accessToken')?.value;
  const role = request.cookies.get('role')?.value;

  const isProtectedRoute = pathname.startsWith('/admin') || pathname.startsWith('/garage-owner') || pathname.startsWith('/user');

  if (isProtectedRoute && (!accessToken || !role)) {
    return NextResponse.redirect(new URL(routes.ui.root, request.url));
  }

  if (pathname.startsWith('/admin') && role !== 'admin') {
    return NextResponse.redirect(new URL(routes.ui.root, request.url));
  }
  if (pathname.startsWith('/garage-owner') && role !== 'workshop_owner') {
    return NextResponse.redirect(new URL(routes.ui.root, request.url));
  }
  if (pathname.startsWith('/user') && role !== 'customer') {
    return NextResponse.redirect(new URL(routes.ui.root, request.url));
  }
  if (pathname.startsWith('/payment') && role !== 'workshop_owner') {
    return NextResponse.redirect(new URL(routes.ui.root, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/garage-owner/:path*', '/user/:path*'],
};
