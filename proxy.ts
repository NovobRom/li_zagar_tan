import { NextRequest, NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const requestHeaders = new Headers(request.headers);

  if (pathname === '/en') {
    requestHeaders.set('x-locale', 'en');
  } else if (pathname === '/ru') {
    requestHeaders.set('x-locale', 'ru');
  } else if (pathname === '/') {
    requestHeaders.set('x-locale', 'lt');
  }

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ['/', '/en', '/ru'],
};
