import { describe, expect, it } from 'vitest'
import {
  defaultParseSearch,
  defaultStringifySearch,
} from '../src/searchParams'

describe('defaultStringifySearch', () => {
  it('should leave plain strings unquoted', () => {
    expect(defaultStringifySearch({ name: 'foo' })).toBe('?name=foo')
  })

  it('should quote strings that are valid JSON numbers to preserve their type', () => {
    const searchStr = defaultStringifySearch({ count: '1' })
    expect(searchStr).toBe('?count=%221%22')
    expect(defaultParseSearch(searchStr)).toEqual({ count: '1' })
  })

  it('should quote strings that are valid JSON floats to preserve their type', () => {
    const searchStr = defaultStringifySearch({ ratio: '2.5' })
    expect(searchStr).toBe('?ratio=%222.5%22')
    expect(defaultParseSearch(searchStr)).toEqual({ ratio: '2.5' })
  })

  it('should quote strings that are valid JSON booleans to preserve their type', () => {
    const searchStr = defaultStringifySearch({ flag: 'true' })
    expect(searchStr).toBe('?flag=%22true%22')
    expect(defaultParseSearch(searchStr)).toEqual({ flag: 'true' })
  })

  it('should quote strings that are valid JSON null to preserve their type', () => {
    const searchStr = defaultStringifySearch({ value: 'null' })
    expect(searchStr).toBe('?value=%22null%22')
    expect(defaultParseSearch(searchStr)).toEqual({ value: 'null' })
  })

  it('should quote strings that are already quoted JSON strings', () => {
    const searchStr = defaultStringifySearch({ value: '"hello"' })
    expect(searchStr).toBe('?value=%22%5C%22hello%5C%22%22')
    expect(defaultParseSearch(searchStr)).toEqual({ value: '"hello"' })
  })

  it('should preserve string types through a full round trip', () => {
    const search = { page: '2', q: 'hello', flag: 'false' }
    const searchStr = defaultStringifySearch(search)
    expect(searchStr).toBe('?page=%222%22&q=hello&flag=%22false%22')
    expect(defaultParseSearch(searchStr)).toEqual(search)
  })

  it('should parse plain unquoted values as their decoded strings', () => {
    expect(defaultParseSearch('?name=foo')).toEqual({ name: 'foo' })
  })
})
