import type { NextResponse } from 'next/server';

/**
 * RECTOR Academy is served from one canonical custom domain
 * (academy.rectorspace.com) plus Vercel's non-canonical *.vercel.app hosts
 * (the project alias and per-PR preview deployments). To stop those hosts being
 * indexed as duplicates of the canonical site, we tag any response served from
 * a *.vercel.app host with `X-Robots-Tag: noindex`. The custom domain is left
 * fully indexable.
 */
export function applyAliasNoindex(
  response: NextResponse,
  host: string | null,
): NextResponse {
  if (host?.endsWith('.vercel.app')) {
    response.headers.set('x-robots-tag', 'noindex');
  }
  return response;
}
