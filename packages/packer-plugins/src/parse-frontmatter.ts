/**
 * Copyright IBM Corp. 2021, 2025
 * SPDX-License-Identifier: MPL-2.0
 */

import grayMatter from 'gray-matter'

function disabledEngine(name: string) {
  return {
    parse() {
      throw new Error(
        `Front matter language "${name}" is not allowed in plugin docs. Use YAML front matter.`
      )
    },
  }
}

// gray-matter selects a parser from the language tag after the opening
// delimiter (for example `---js`), and its default `js`/`javascript` engines
// run the front matter through `eval`. Plugin docs come from third-party
// repositories, so those engines must never run.
const SAFE_OPTIONS = {
  engines: {
    js: disabledEngine('js'),
    javascript: disabledEngine('javascript'),
  },
}

export function parseFrontmatter(fileString: string) {
  return grayMatter(fileString, SAFE_OPTIONS)
}
