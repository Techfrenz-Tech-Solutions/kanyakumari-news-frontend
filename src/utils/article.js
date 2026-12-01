export const localizedField = (article, englishKey, tamilKey, lang) =>
  lang === 'TA' ? (article?.[tamilKey] || article?.[englishKey] || '') : (article?.[englishKey] || '')

export const articleImage = (article) => article?.image || '/news-placeholder.svg'

export function contentState({ loading, error, items }) {
  if (loading) return 'loading'
  if (error) return 'error'
  if (!items?.length) return 'empty'
  return 'loaded'
}

/**
 * Converts plain-text content into HTML for display in the article page.
 *
 * Rules:
 *  - If the content already has HTML tags (rich-text editor), return as-is.
 *  - Every non-empty line becomes its own <p> paragraph.
 *  - Blank lines between lines produce a visible gap (empty <p> with spacing).
 *  - No bullet points or list elements are used.
 */
export function formatArticleContent(content) {
  if (!content) return ''

  // Already HTML — return untouched so existing articles are unaffected.
  if (/<[a-z][\s\S]*>/i.test(content)) return content

  return content
    .split(/\r?\n/)
    .map((line) => {
      const trimmed = line.trim()
      // blank line → spacer paragraph for the gap
      if (trimmed === '') return '<p class="content-gap"></p>'
      return `<p>${trimmed}</p>`
    })
    .join('\n')
}
