import { getCategoryLabel } from '@/lib/utils'
import MedalBadge from '@/components/ui/MedalBadge'
import type { Award } from '@/types/athlete'

function getMedalFromTitle(title: string): 'gold' | 'silver' | 'bronze' | null {
  const t = title.toLowerCase()
  if (t.includes('gold')) return 'gold'
  if (t.includes('silver')) return 'silver'
  if (t.includes('bronze')) return 'bronze'
  return null
}

export default function AwardsTimeline({ awards }: { awards: Award[] }) {
  if (awards.length === 0) return null

  // Group by category
  const grouped = awards.reduce<Record<string, Award[]>>((acc, award) => {
    if (!acc[award.category]) acc[award.category] = []
    acc[award.category].push(award)
    return acc
  }, {})

  const categoryOrder = ['olympic', 'world-championship', 'world-indoor', 'commonwealth', 'marathon-major', 'marathon', 'diamond-league', 'regional', 'honor']

  return (
    <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-bg-elevated flex items-center justify-between">
        <h2 className="text-sm font-semibold text-text-primary">Awards & Medals</h2>
        <span className="text-xs text-text-muted">{awards.length} total</span>
      </div>

      <div className="divide-y divide-border">
        {categoryOrder
          .filter(cat => grouped[cat])
          .map(cat => (
            <div key={cat}>
              {/* Category header */}
              <div className="px-4 py-2 bg-bg-elevated/50">
                <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                  {getCategoryLabel(cat)}
                </span>
              </div>

              {/* Awards in category */}
              <div className="divide-y divide-border">
                {grouped[cat]
                  .sort((a, b) => b.year - a.year)
                  .map((award, i) => {
                    const medal = getMedalFromTitle(award.title)
                    return (
                      <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-bg-elevated transition-colors">
                        {/* Year */}
                        <span className="text-xs font-semibold text-text-muted w-10 shrink-0 pt-0.5">
                          {award.year}
                        </span>

                        {/* Title */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-primary leading-tight">{award.title}</p>
                          {award.event && (
                            <p className="text-xs text-text-muted mt-0.5">{award.event}</p>
                          )}
                          {award.competition && (
                            <p className="text-xs text-text-muted">{award.competition}</p>
                          )}
                          {award.location && (
                            <p className="text-xs text-text-muted">{award.location}</p>
                          )}
                        </div>

                        {/* Medal badge */}
                        {medal && <MedalBadge medal={medal} className="shrink-0 mt-0.5" />}
                      </div>
                    )
                  })}
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}
