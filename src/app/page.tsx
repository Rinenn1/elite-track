import { getSiteStats, getRecentFeedItems, getTopAthletes } from '@/lib/data/athletes'
import HeroStats from '@/components/home/HeroStats'
import LatestFeed from '@/components/home/LatestFeed'
import TopAthletes from '@/components/home/TopAthletes'

export default function HomePage() {
  const stats = getSiteStats()
  const feedItems = getRecentFeedItems(15)
  const topAthletes = getTopAthletes(5)

  return (
    <div>
      {/* Hero */}
      <section className="bg-bg-primary border-b border-border py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
              Track &amp; Field Database
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary leading-tight">
              The Definitive Athletes<br />
              <span className="text-accent">Reference</span>
            </h1>
            <p className="mt-4 text-text-secondary text-base leading-relaxed">
              World records, Olympic medals, career stats, and full biographies for the greatest track &amp; field athletes of all time.
            </p>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <HeroStats stats={stats} />

      {/* Latest feed */}
      <LatestFeed items={feedItems} />

      {/* Top athletes */}
      <TopAthletes athletes={topAthletes} />
    </div>
  )
}
