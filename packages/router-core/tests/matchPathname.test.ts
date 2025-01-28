import { describe, expect, it } from 'vitest'
import { matchPathname } from '../src/path'

describe('matchPathname fuzzy matching', () => {
  it('should match a parent route against a nested pathname (fuzzy)', () => {
    expect(
      matchPathname('/', '/posts/1', { to: '/posts', fuzzy: true }),
    ).toStrictEqual({ '**': '1' })
  })

  it('should match a parent route against a nested pathname with a non-root basepath (fuzzy)', () => {
    expect(
      matchPathname('/basepath', '/basepath/posts/1', {
        to: '/posts',
        fuzzy: true,
      }),
    ).toStrictEqual({ '**': '1' })
  })

  it('should match a parent route against a nested pathname with caseSensitive explicitly disabled (fuzzy)', () => {
    expect(
      matchPathname('/basepath', '/basepath/posts/1', {
        to: '/posts',
        fuzzy: true,
        caseSensitive: false,
      }),
    ).toStrictEqual({ '**': '1' })
  })

  it('should still match a parent route against a nested pathname when caseSensitive is enabled (fuzzy)', () => {
    expect(
      matchPathname('/', '/posts/1', {
        to: '/posts',
        fuzzy: true,
        caseSensitive: true,
      }),
    ).toStrictEqual({ '**': '1' })
  })

  it('should not match a parent route against a nested pathname without fuzzy matching', () => {
    expect(matchPathname('/', '/posts/1', { to: '/posts' })).toStrictEqual(
      undefined,
    )
  })
})
