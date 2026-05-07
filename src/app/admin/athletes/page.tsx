import Link from 'next/link'
import { getAllAthletes } from '@/lib/data/athletes'
import { getCountryFlag } from '@/lib/utils'
import StatusBadge from '@/components/ui/StatusBadge'
import { Plus, Pencil } from 'lucide-react'

export default function AdminAthletesPage() {
  const athletes = getAllAthletes()

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Athletes</h1>
          <p className="text-text-secondary text-sm mt-1">{athletes.length} athletes in the database</p>
        </div>
        <Link
          href="/admin/athletes/new"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors"
        >
          <Plus size={15} />
          Add Athlete
        </Link>
      </div>

      <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-[11px] font-semibold uppercase tracking-wider text-text-muted bg-bg-elevated">
              <th className="px-4 py-2.5 text-left">Athlete</th>
              <th className="px-4 py-2.5 text-left hidden sm:table-cell">Events</th>
              <th className="px-4 py-2.5 text-left hidden md:table-cell">WRs</th>
              <th className="px-4 py-2.5 text-left">Status</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {athletes.map(athlete => (
              <tr key={athlete.slug} className="hover:bg-bg-elevated transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span>{getCountryFlag(athlete.countryCode)}</span>
                    <div>
                      <p className="font-medium text-text-primary">{athlete.name}</p>
                      {athlete.nickname && (
                        <p className="text-xs text-text-muted">"{athlete.nickname}"</p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-text-secondary text-xs hidden sm:table-cell">
                  {athlete.events.join(', ')}
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span className="text-sm font-semibold text-accent">
                    {athlete.worldRecords.filter(r => r.status.toLowerCase().startsWith('current')).length}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={athlete.status} />
                </td>
                <td className="px-4 py-3 text-right">
                  <Link
                    href={`/admin/athletes/${athlete.slug}`}
                    className="inline-flex items-center gap-1 text-xs px-2.5 py-1.5 rounded border border-border text-text-secondary hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <Pencil size={11} />
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
