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
 *  - A blank line between points = paragraph break → each group of lines
 *    becomes its own <ul> block, giving a visible gap between sections.
 *  - Consecutive non-empty lines inside one group = bullet points (<li>).
 *  - A group with only one line becomes a <p> (no lone bullet).
 */
export function formatArticleContent(content) {
  if (!content) return ''

  // Already HTML — return untouched so existing articles are unaffected.
  if (/<[a-z][\s\S]*>/i.test(content)) return content

  // Split into groups separated by one or more blank lines.
  const groups = content
    .split(/\r?\n/)
    .reduce((acc, line) => {
      const trimmed = line.trim()
      if (trimmed === '') {
        // blank line → start a new group
        if (acc[acc.length - 1]?.length > 0) acc.push([])
      } else {
        if (acc.length === 0) acc.push([])
        acc[acc.length - 1].push(trimmed)
      }
      return acc
    }, [])
    .filter((g) => g.length > 0)

  if (groups.length === 0) return ''

  return groups
    .map((group) => {
      if (group.length === 1) return `<p>${group[0]}</p>`
      const items = group.map((line) => `<li>${line}</li>`).join('\n')
      return `<ul>\n${items}\n</ul>`
    })
    .join('\n')
}
