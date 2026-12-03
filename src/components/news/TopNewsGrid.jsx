import { Link } from 'react-router-dom'
import { FiClock } from 'react-icons/fi'
import Badge from '../ui/Badge.jsx'
import { timeAgo } from '../../utils/format.js'
import { useLang } from '../../context/LanguageContext.jsx'

const IMAGE_FALLBACK = '/news-placeholder.svg'

export default function TopNewsGrid({ articles = [] }) {
  const { lang, t } = useLang()

  const titleOf   = (a) => lang === 'TA' ? (a.titleTA   || a.title)   : a.title
  const excerptOf = (a) => lang === 'TA' ? (a.excerptTA || a.excerpt) : a.excerpt

  // Show ALL articles, not just first 3 — grid wraps automatically to next row
  if (articles.length === 0) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="flex gap-3 animate-pulse">
            <div className="w-28 h-20 shrink-0 rounded-md bg-black/10" />
            <div className="flex-1 space-y-2 py-1">
              <div className="h-3 bg-black/10 rounded w-full" />
              <div className="h-3 bg-black/10 rounded w-5/6" />
              <div className="h-3 bg-black/10 rounded w-3/4" />
              <div className="h-2.5 bg-black/10 rounded w-1/3 mt-2" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {articles.map((article) => (
        <Link
          key={article.id}
          to={`/article/${article.slug}`}
          className="group flex gap-3 items-start card-surface p-3 rounded-md"
        >
          {/* Left: Photo */}
          <div className="w-28 h-20 shrink-0 overflow-hidden rounded-md">
            <img
              src={article.image || IMAGE_FALLBACK}
              alt={titleOf(article)}
              loading="lazy"
              onError={(e) => { e.currentTarget.src = IMAGE_FALLBACK }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Right: Content */}
          <div className="flex flex-col min-w-0 flex-1">
            <div className="flex items-center gap-1.5 mb-1">
              {article.breaking && <Badge variant="breaking" pulse>{t.breaking}</Badge>}
              <span className="eyebrow truncate">{article.category}</span>
            </div>
            <h3 className="font-display text-sm font-bold leading-snug line-clamp-3 group-hover:text-primary transition-colors">
              {titleOf(article)}
            </h3>
            <p className="text-xs text-ink-soft mt-1 line-clamp-2 leading-relaxed">
              {excerptOf(article)}
            </p>
            <div className="flex items-center gap-1 text-[11px] text-ink-soft font-mono mt-auto pt-2">
              <FiClock size={10} />
              <span>{timeAgo(article.publishedAt)}</span>
              <span>· {article.readTime} {t.minutesRead}</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  )
}
