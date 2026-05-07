import Link from 'next/link'
import { getCountryFlag, getNationalityShort } from '@/lib/utils'
import StatusBadge from '@/components/ui/StatusBadge'
import type { Athlete } from '@/types/athlete'

interface AthleteRowProps {
  athlete: Athlete
  rank: number
}

export default function AthleteRow({ athlete, rank }: AthleteRowProps) {
  const currentWRs = athlete.worldRecords.filter(r => r.status.toLowerCase().startsWith('current'))
  const olympicGolds = athlete.careerStats.olympicGolds ?? 0
  const worldGolds = athlete.careerStats.worldChampionshipGolds ?? 0

  return (
    <Link
      href={`/athletes/${athlete.slug}`}
      className="group flex items-center gap-4 px-4 py-3 hover:bg-bg-elevated transition-colors"
    >
      {/* Rank */}
      <span className="w-7 text-sm text-text-muted text-right shrink-0">{rank}</span>

      {/* Avatar */}
      <div className="w-9 h-9 rounded-full bg-bg-elevated border border-border flex items-center justify-center text-sm font-bold text-text-secondary shrink-0">
        {athlete.name.charAt(0)}
      </div>

      {/* Name + country */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-sm text-text-primary group-hover:text-accent transition-colors">
            {athlete.name}
          </span>
          {athlete.nickname && (
            <span className="text-xs text-text-muted hidden sm:inline">"{athlete.nickname}"</span>
          )}
        </div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-sm">{getCountryFlag(athlete.countryCode)}</span>
          <span className="text-xs text-text-muted">{getNationalityShort(athlete.nationality)}</span>
        </div>
      </div>

      {/* Events */}
      <div className="hidden md:flex items-center gap-1 shrink-0">
        {athlete.events.slice(0, 3).map(ev => (
          <span key={ev} className="text-xs px-2 py-0.5 rounded bg-bg-elevated border border-border text-text-secondary">
            {ev}
          </span>
        ))}
        {athlete.events.length > 3 && (
          <span className="text-xs text-text-muted">+{athlete.events.length - 3}</span>
        )}
      </div>

      {/* WRs */}
      <div className="hidden sm:block text-sm text-center shrink-0 w-16">
        {currentWRs.length > 0 ? (
          <span className="font-semibold text-accent">{currentWRs.length}</span>
        ) : (
          <span className="text-text-muted">—</span>
        )}
        <p className="text-[10px] text-text-muted">WRs</p>
      </div>

      {/* Olympic Golds */}
      <div className="hidden sm:block text-sm text-center shrink-0 w-16">
        {olympicGolds > 0 ? (
          <span className="font-semibold text-amber-400">{olympicGolds}</span>
        ) : (
          <span className="text-text-muted">—</span>
        )}
        <p className="text-[10px] text-text-muted">Olympic</p>
      </div>

      {/* World Golds */}
      <div className="hidden lg:block text-sm text-center shrink-0 w-16">
        {worldGolds > 0 ? (
          <span className="font-semibold text-text-primary">{worldGolds}</span>
        ) : (
          <span className="text-text-muted">—</span>
        )}
        <p className="text-[10px] text-text-muted">World</p>
      </div>

      {/* Status */}
      <div className="shrink-0">
        <StatusBadge status={athlete.status} />
      </div>
    </Link>
  )
}
