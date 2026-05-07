import Link from 'next/link'
import { getCountryFlag } from '@/lib/utils'
import type { Athlete } from '@/types/athlete'

export default function TopAthletes({ athletes }: { athletes: Athlete[] }) {
  return (
    <section className="py-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-text-primary">Top Athletes</h2>
          <Link href="/athletes" className="text-sm text-accent hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {athletes.map((athlete, i) => {
            const totalGolds =
              (athlete.careerStats.olympicGolds ?? 0) +
              (athlete.careerStats.worldChampionshipGolds ?? 0)

            return (
              <Link
                key={athlete.slug}
                href={`/athletes/${athlete.slug}`}
                className="group flex flex-col gap-2 rounded-lg border border-border bg-bg-surface p-4 hover:border-accent/40 transition-colors"
              >
                {/* Rank */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-text-muted">#{i + 1}</span>
                  <span className="text-lg">{getCountryFlag(athlete.countryCode)}</span>
                </div>

                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-bg-elevated border border-border flex items-center justify-center text-xl font-bold text-text-secondary">
                  {athlete.name.charAt(0)}
                </div>

                {/* Info */}
                <div>
                  <p className="text-sm font-semibold text-text-primary group-hover:text-accent transition-colors leading-tight">
                    {athlete.name}
                  </p>
                  <p className="text-xs text-text-muted mt-0.5">{athlete.events.join(' · ')}</p>
                </div>

                {/* Key stat */}
                <div className="flex items-center gap-3 text-xs mt-auto">
                  <span className="text-amber-400 font-medium">
                    {athlete.careerStats.olympicGolds ?? 0} Olympic Gold{athlete.careerStats.olympicGolds !== 1 ? 's' : ''}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
