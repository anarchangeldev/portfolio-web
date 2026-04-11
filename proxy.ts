import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Sets a `locale-hint` cookie for Czech visitors (CZ IP) who haven't
 * manually chosen a locale yet. LocaleProvider reads this on first mount.
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();

  // Only set hint if user hasn't already made an explicit locale choice
  if (!request.cookies.has('locale-hint') && !request.cookies.has('locale')) {
    const country = request.headers.get('x-vercel-ip-country');
    if (country === 'CZ') {
      response.cookies.set('locale-hint', 'cs', {
        path: '/',
        maxAge: 86400,
        sameSite: 'lax',
        httpOnly: false, // must be readable by client JS
      });
    }
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ],
};
