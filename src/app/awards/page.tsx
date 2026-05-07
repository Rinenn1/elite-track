import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllAwards } from '@/lib/data/athletes'
import { getCountryFlag, getCategoryLabel } from '@/lib/utils'
import MedalBadge from '@/components/ui/MedalBadge'

export const metadata: Metadata = {
  title: 'Awards & Medals',
  description: 'All awards and medals in the EliteTrack database.',
}

function getMedalFromTitle(title: string): 'gold' | 'silver' | 'bronze' | null {
  const t = title.toLowerCase()
  if (t.includes('gold')) return 'gold'
  if (t.includes('silver')) return 'silver'
  if (t.includes('bronze')) return 'bronze'
  return null
}

export default function AwardsPage() {
  const awards = getAllAwards().sort((a, b) => b.award.year - a.award.year)

  const grouped = awards.reduce<Record<string, typeof awards>>((acc, item) => {
    const cat = item.award.category
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(item)
    return acc
  }, {})

  const categoryOrder = ['olympic', 'world-championship', 'world-indoor', 'commonwealth', 'marathon-major', 'marathon', 'diamond-league', 'regional', 'honor']

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Awards & Medals</h1>
        <p className="text-text-secondary text-sm mt-1">{awards.length} total awards across all athletes</p>
      </div>

      <div className="space-y-8">
        {categoryOrder
          .filter(cat => grouped[cat])
          .map(cat => (
            <section key={cat}>
              <h2 className="text-base font-semibold text-text-primary mb-3">
                {getCategoryLabel(cat)}
                <span className="ml-2 text-xs text-text-muted font-normal">
                  ({grouped[cat].length})
                </span>
              </h2>

              <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-text-muted bg-bg-elevated">
                      <th className="px-4 py-2.5 text-left">Year</th>
                      <th className="px-4 py-2.5 text-left">Award</th>
                      <th className="px-4 py-2.5 text-left">Athlete</th>
                      <th className="px-4 py-2.5 text-left hidden md:table-cell">Competition</th>
                      <th className="px-4 py-2.5 text-left">Medal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {grouped[cat].map(({ athlete, award }, i) => (
                      <tr key={i} className="hover:bg-bg-elevated transition-colors">
                        <td className="px-4 py-2.5 text-text-secondary font-medium w-14">
                          {award.year}
                        </td>
                        <td className="px-4 py-2.5 text-text-primary">{award.title}</td>
                        <td className="px-4 py-2.5">
                          <Link
                            href={`/athletes/${athlete.slug}`}
                            className="flex items-center gap-2 hover:text-accent transition-colors"
                          >
                            <span className="text-base">{getCountryFlag(athlete.countryCode)}</span>
                            <span className="font-medium text-text-primary">{athlete.name}</span>
                          </Link>
                        </td>
                        <td className="px-4 py-2.5 text-text-secondary text-xs hidden md:table-cell">
                          {award.competition ?? award.location ?? '—'}
                        </td>
                        <td className="px-4 py-2.5">
                          <MedalBadge medal={getMedalFromTitle(award.title)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
      </div>
    </div>
  )
}
