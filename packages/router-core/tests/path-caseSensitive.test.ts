import { describe, expect, it } from 'vitest'
import { matchPathname } from '../src/path'

describe('matchPathname caseSensitive', () => {
  describe('caseSensitive: true', () => {
    it('should not match when the pathname segment has different case', () => {
      expect(
        matchPathname('/', '/Users', { to: '/users', caseSensitive: true }),
      ).toBeUndefined()
    })

    it('should not match when the route segment has different case', () => {
      expect(
        matchPathname('/', '/users', { to: '/Users', caseSensitive: true }),
      ).toBeUndefined()
    })

    it('should not match multi-segment paths with different case', () => {
      expect(
        matchPathname('/', '/a/Users', { to: '/a/users', caseSensitive: true }),
      ).toBeUndefined()
    })

    it('should not match different case under a basepath', () => {
      expect(
        matchPathname('/app', '/app/Users', {
          to: '/users',
          caseSensitive: true,
        }),
      ).toBeUndefined()
    })

    it('should match when both paths are exactly the same', () => {
      expect(
        matchPathname('/', '/users', { to: '/users', caseSensitive: true }),
      ).toStrictEqual({})
    })

    it('should not match an entirely different path', () => {
      expect(
        matchPathname('/', '/users', { to: '/posts', caseSensitive: true }),
      ).toBeUndefined()
    })
  })

  describe('caseSensitive: false (default)', () => {
    it('should match when the pathname segment has different case', () => {
      expect(matchPathname('/', '/Users', { to: '/users' })).toStrictEqual({})
    })

    it('should match when the route segment has different case', () => {
      expect(matchPathname('/', '/users', { to: '/Users' })).toStrictEqual({})
    })

    it('should match different case under a basepath', () => {
      expect(
        matchPathname('/App', '/App/users', { to: '/users' }),
      ).toStrictEqual({})
    })
  })
})
