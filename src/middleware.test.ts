import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import middleware from './middleware';

describe('middleware — non-canonical host noindex', () => {
  it('tags a *.vercel.app alias request with X-Robots-Tag: noindex', () => {
    const request = new NextRequest('https://rector-academy.vercel.app/en', {
      headers: { host: 'rector-academy.vercel.app' },
    });
    const response = middleware(request);
    expect(response.headers.get('x-robots-tag')).toBe('noindex');
  });

  it('leaves a request on the canonical custom domain indexable', () => {
    const request = new NextRequest('https://academy.rectorspace.com/en', {
      headers: { host: 'academy.rectorspace.com' },
    });
    const response = middleware(request);
    expect(response.headers.get('x-robots-tag')).toBeNull();
  });
});
