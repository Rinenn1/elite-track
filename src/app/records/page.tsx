import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllWorldRecords, getUniqueEvents } from '@/lib/data/athletes'
import { formatDate, getCountryFlag } from '@/lib/utils'
import RecordBadge from '@/components/ui/RecordBadge'

export const metadata: Metadata = {
  title: 'World Records',
  description: 'All track & field world records in the EliteTrack database.',
}

export default function RecordsPage() {
  const records = getAllWorldRecords().sort(
    (a, b) => new Date(b.record.date).getTime() - new Date(a.record.date).getTime()
  )

  const current = records.filter(r => r.record.status.toLowerCase().startsWith('current'))
  const former = records.filter(r => !r.record.status.toLowerCase().startsWith('current'))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">World Records</h1>
        <p className="text-text-secondary text-sm mt-1">
          {current.length} current world records · {former.length} former records
        </p>
      </div>

      {/* Current records */}
      <section className="mb-10">
        <h2 className="text-base font-semibold text-text-primary mb-3">Current World Records</h2>
        <RecordsTable records={current} />
      </section>

      {/* Former records */}
      {former.length > 0 && (
        <section>
          <h2 className="text-base font-semibold text-text-primary mb-3">Former World Records</h2>
          <RecordsTable records={former} />
        </section>
      )}
    </div>
  )
}

function RecordsTable({ records }: { records: ReturnType<typeof getAllWorldRecords> }) {
  return (
    <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-text-muted bg-bg-elevated">
              <th className="px-4 py-2.5 text-left">Event</th>
              <th className="px-4 py-2.5 text-left">Record</th>
              <th className="px-4 py-2.5 text-left">Athlete</th>
              <th className="px-4 py-2.5 text-left hidden sm:table-cell">Date</th>
              <th className="px-4 py-2.5 text-left hidden md:table-cell">Location</th>
              <th className="px-4 py-2.5 text-left">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {records.map(({ athlete, record }, i) => (
              <tr key={i} className="hover:bg-bg-elevated transition-colors">
                <td className="px-4 py-3 font-medium text-text-primary">{record.event}</td>
                <td className="px-4 py-3 font-mono font-bold text-accent">{record.record}</td>
                <td className="px-4 py-3">
                  <Link
                    href={`/athletes/${athlete.slug}`}
                    className="flex items-center gap-2 hover:text-accent transition-colors"
                  >
                    <span className="text-base">{getCountryFlag(athlete.countryCode)}</span>
                    <span className="font-medium text-text-primary">{athlete.name}</span>
                  </Link>
                </td>
                <td className="px-4 py-3 text-text-secondary hidden sm:table-cell">
                  {formatDate(record.date)}
                </td>
                <td className="px-4 py-3 text-text-secondary hidden md:table-cell text-xs">
                  {record.location ?? '—'}
                </td>
                <td className="px-4 py-3">
                  <RecordBadge status={record.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
