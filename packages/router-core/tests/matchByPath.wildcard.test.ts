import { describe, expect, it } from 'vitest'
import { matchPathname } from '../src/path'

describe('matchPathname with wildcard routes', () => {
  it('should capture the full remaining pathname as the splat for a catch-all route', () => {
    expect(
      matchPathname('/', '/posts/1/edit', {
        to: '/posts/*',
        fuzzy: false,
      }),
    ).toStrictEqual({
      '*': '1/edit',
      _splat: '1/edit',
    })
  })

  it('should capture the full remaining pathname as the splat when a basepath is used', () => {
    expect(
      matchPathname('/app', '/app/files/a/b', {
        to: '/files/*',
      }),
    ).toStrictEqual({
      '*': 'a/b',
      _splat: 'a/b',
    })
  })

  it('should capture the full pathname as the splat when matching the default wildcard', () => {
    expect(matchPathname('/', '/a/b/c', {})).toStrictEqual({
      '*': 'a/b/c',
      _splat: 'a/b/c',
    })
  })
})
