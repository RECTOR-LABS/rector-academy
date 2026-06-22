import createMiddleware from 'next-intl/middleware';
import type { NextRequest } from 'next/server';
import { routing } from './i18n/routing';
import { applyAliasNoindex } from './lib/seo/alias-noindex';

const handleI18nRouting = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const response = handleI18nRouting(request);
  return applyAliasNoindex(response, request.headers.get('host'));
}

export const config = {
  matcher: [
    '/',
    '/(en|pt|es|hi)/:path*',
    '/((?!api|_next|_vercel|studio|.*\\..*).*)',
  ],
};
