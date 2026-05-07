import { formatDate } from '@/lib/utils'
import RecordBadge from '@/components/ui/RecordBadge'
import type { WorldRecord } from '@/types/athlete'

export default function WorldRecordsTable({ records }: { records: WorldRecord[] }) {
  if (records.length === 0) return null

  return (
    <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-bg-elevated flex items-center justify-between">
        <h2 className="text-sm font-semibold text-text-primary">World Records</h2>
        <span className="text-xs text-text-muted">{records.length} record{records.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-text-muted">
              <th className="px-4 py-2.5 text-left">Event</th>
              <th className="px-4 py-2.5 text-left">Record</th>
              <th className="px-4 py-2.5 text-left hidden sm:table-cell">Date</th>
              <th className="px-4 py-2.5 text-left hidden md:table-cell">Location</th>
              <th className="px-4 py-2.5 text-left hidden lg:table-cell">Competition</th>
              <th className="px-4 py-2.5 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {records.map((rec, i) => (
              <tr key={i} className="hover:bg-bg-elevated transition-colors">
                <td className="px-4 py-3 font-medium text-text-primary">{rec.event}</td>
                <td className="px-4 py-3 font-mono font-semibold text-accent">{rec.record}</td>
                <td className="px-4 py-3 text-text-secondary hidden sm:table-cell">
                  {formatDate(rec.date)}
                </td>
                <td className="px-4 py-3 text-text-secondary hidden md:table-cell">
                  {rec.location ?? '—'}
                </td>
                <td className="px-4 py-3 text-text-secondary hidden lg:table-cell text-xs">
                  {rec.competition ?? '—'}
                </td>
                <td className="px-4 py-3">
                  <RecordBadge status={rec.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
