import MedalBadge from '@/components/ui/MedalBadge'
import type { CompetitionResult } from '@/types/athlete'

export default function CompetitionHistory({ results }: { results: CompetitionResult[] }) {
  if (results.length === 0) return null

  const sorted = [...results].sort((a, b) => b.year - a.year)

  return (
    <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-bg-elevated flex items-center justify-between">
        <h2 className="text-sm font-semibold text-text-primary">Competition History</h2>
        <span className="text-xs text-text-muted">{results.length} entries</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <th className="px-4 py-2.5 text-left">Year</th>
              <th className="px-4 py-2.5 text-left">Competition</th>
              <th className="px-4 py-2.5 text-left">Event</th>
              <th className="px-4 py-2.5 text-left">Result</th>
              <th className="px-4 py-2.5 text-left hidden sm:table-cell">Place</th>
              <th className="px-4 py-2.5 text-left">Medal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sorted.map((r, i) => (
              <tr key={i} className="hover:bg-bg-elevated transition-colors">
                <td className="px-4 py-2.5 text-text-secondary font-medium">{r.year}</td>
                <td className="px-4 py-2.5 text-text-primary">{r.competition}</td>
                <td className="px-4 py-2.5 text-text-secondary">{r.event}</td>
                <td className="px-4 py-2.5 font-mono font-medium text-text-primary">{r.result}</td>
                <td className="px-4 py-2.5 text-text-secondary hidden sm:table-cell">
                  {r.place != null ? `#${r.place}` : '—'}
                </td>
                <td className="px-4 py-2.5">
                  {r.medal ? (
                    <MedalBadge medal={r.medal} />
                  ) : (
                    <span className="text-text-muted">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
