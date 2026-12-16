/**
 * Copyright IBM Corp. 2021, 2025
 * SPDX-License-Identifier: MPL-2.0
 */

import { parseFrontmatter } from '../parse-frontmatter'

describe('parseFrontmatter', () => {
  test('parses YAML front matter', () => {
    const { data } = parseFrontmatter('---\nnav_title: Hello\n---\n# Body')
    expect(data).toEqual({ nav_title: 'Hello' })
  })

  test.each(['js', 'javascript', 'JS'])(
    'does not evaluate `---%s` front matter',
    (language) => {
      ;(global as any).__frontmatterPwned = false
      const input = `---${language}\n(global.__frontmatterPwned = true, { nav_title: 'x' })\n---\n# Body`
      expect(() => parseFrontmatter(input)).toThrow(/not allowed/)
      expect((global as any).__frontmatterPwned).toBe(false)
    }
  )
})
