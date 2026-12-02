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
 * Converts plain-text content into HTML for the article page.
 *
 * Rules:
 *  - Already-HTML content (rich-text editor) → returned as-is.
 *  - A blank line (Enter pressed twice) → new paragraph, visible gap.
 *  - A single Enter within a paragraph → <br> line break, no extra gap.
 *
 * This mirrors exactly how the admin types: lines within one thought stay
 * together, and pressing Enter twice separates them into distinct paragraphs.
 */
export function formatArticleContent(content) {
  if (!content) return ''

  // Already HTML — return untouched so existing articles are unaffected.
  if (/<[a-z][\s\S]*>/i.test(content)) return content

  // Split into paragraph blocks on one-or-more blank lines.
  const paragraphs = content
    .split(/\r?\n(\s*\r?\n)+/)          // split on blank lines
    .map((block) => block.trim())
    .filter((block) => block.length > 0)

  if (paragraphs.length === 0) return ''

  return paragraphs
    .map((block) => {
      // Within a block, single newlines become <br> so the line break is visible.
      const inner = block
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0)
        .join('<br>')
      return `<p>${inner}</p>`
    })
    .join('\n')
}
