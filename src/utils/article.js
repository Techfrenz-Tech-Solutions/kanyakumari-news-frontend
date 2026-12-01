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
 * Converts plain-text content (one point per line) into an HTML bullet list.
 * If the content already contains HTML tags (from a rich-text editor), it is
 * returned as-is so existing formatted articles are unaffected.
 */
export function formatArticleContent(content) {
  if (!content) return ''

  // If the content already has HTML tags, trust it and return as-is.
  if (/<[a-z][\s\S]*>/i.test(content)) return content

  // Split on newlines, strip empty lines, and wrap each point in <li>.
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)

  if (lines.length === 0) return ''

  // Single line: just return it as a paragraph so it doesn't become a lone bullet.
  if (lines.length === 1) return `<p>${lines[0]}</p>`

  const items = lines.map((line) => `<li>${line}</li>`).join('\n')
  return `<ul>\n${items}\n</ul>`
}
