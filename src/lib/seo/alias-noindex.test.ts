import { describe, it, expect } from 'vitest';
import { NextResponse } from 'next/server';
import { applyAliasNoindex } from './alias-noindex';

describe('applyAliasNoindex', () => {
  it('sets X-Robots-Tag: noindex when the host is a *.vercel.app alias', () => {
    const response = NextResponse.next();
    applyAliasNoindex(response, 'rector-academy.vercel.app');
    expect(response.headers.get('x-robots-tag')).toBe('noindex');
  });

  it('also noindexes preview deployment hosts', () => {
    const response = NextResponse.next();
    applyAliasNoindex(response, 'rector-academy-abc123-rectors-projects.vercel.app');
    expect(response.headers.get('x-robots-tag')).toBe('noindex');
  });

  it('leaves the custom production domain indexable (no X-Robots-Tag)', () => {
    const response = NextResponse.next();
    applyAliasNoindex(response, 'academy.rectorspace.com');
    expect(response.headers.get('x-robots-tag')).toBeNull();
  });

  it('does not touch localhost during development', () => {
    const response = NextResponse.next();
    applyAliasNoindex(response, 'localhost:3000');
    expect(response.headers.get('x-robots-tag')).toBeNull();
  });

  it('tolerates a missing host header without throwing', () => {
    const response = NextResponse.next();
    expect(() => applyAliasNoindex(response, null)).not.toThrow();
    expect(response.headers.get('x-robots-tag')).toBeNull();
  });

  it('returns the same response instance so it can be used inline', () => {
    const response = NextResponse.next();
    expect(applyAliasNoindex(response, 'x.vercel.app')).toBe(response);
  });
});
