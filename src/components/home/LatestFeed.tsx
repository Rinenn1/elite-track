import Link from 'next/link'
import { formatDate, getCountryFlag } from '@/lib/utils'
import RecordBadge from '@/components/ui/RecordBadge'
import type { Athlete, WorldRecord } from '@/types/athlete'

interface FeedItem {
  type: 'record' | 'award'
  date: string
  athlete: Athlete
  title: string
  subtitle: string
  badge: string
  record?: WorldRecord
}

export default function LatestFeed({ items }: { items: FeedItem[] }) {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-text-primary">Latest Records & Achievements</h2>
          <Link href="/records" className="text-sm text-accent hover:underline">
            View all records →
          </Link>
        </div>

        <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-bg-surface overflow-hidden">
          {items.map((item, i) => (
            <Link
              key={i}
              href={`/athletes/${item.athlete.slug}`}
              className="flex items-center gap-4 px-4 py-3 hover:bg-bg-elevated transition-colors group"
            >
              {/* Index */}
              <span className="w-6 text-sm text-text-muted text-right shrink-0">{i + 1}</span>

              {/* Athlete avatar placeholder */}
              <div className="w-9 h-9 rounded-full bg-bg-elevated border border-border flex items-center justify-center text-sm font-bold text-text-secondary shrink-0">
                {item.athlete.name.charAt(0)}
              </div>

              {/* Main info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm text-text-primary group-hover:text-accent transition-colors truncate">
                    {item.athlete.name}
                  </span>
                  <span className="text-text-muted text-sm">
                    {getCountryFlag(item.athlete.countryCode)}
                  </span>
                </div>
                <p className="text-xs text-text-muted truncate">{item.title}</p>
              </div>

              {/* Subtitle */}
              <div className="hidden sm:block text-xs text-text-muted text-right shrink-0 max-w-[180px] truncate">
                {item.subtitle}
              </div>

              {/* Badge */}
              <div className="shrink-0">
                {item.type === 'record' ? (
                  <RecordBadge status="current" />
                ) : (
                  <span className="inline-flex items-center text-xs px-2 py-0.5 rounded font-medium bg-amber-400/10 text-amber-400 border border-amber-400/25">
                    🥇 Gold
                  </span>
                )}
              </div>

              {/* Date */}
              <div className="hidden md:block text-xs text-text-muted shrink-0 w-28 text-right">
                {formatDate(item.date)}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
