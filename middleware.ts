import { NextRequest, NextResponse } from 'next/server';

/**
 * Search Console에 '찾을 수 없음(404)'으로 잡힌 옛 주소 → 현재 주소.
 * Cloudflare Pages(@cloudflare/next-on-pages) 배포라 next.config.js의
 * async redirects() 대신 미들웨어에서 영구 리디렉션을 처리한다.
 */
const LEGACY_PATHS: Record<string, string> = {
  '/blog/love-compatibility-guide': '/blog/zodiac-compatibility-guide',
};

export function middleware(request: NextRequest) {
  if (request.nextUrl.hostname === 'www.starfate.day') {
    const canonicalUrl = request.nextUrl.clone();
    canonicalUrl.hostname = 'starfate.day';
    return NextResponse.redirect(canonicalUrl, 308);
  }

  const destination = LEGACY_PATHS[request.nextUrl.pathname];
  if (destination) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = destination;
    return NextResponse.redirect(redirectUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/:path*',
};
