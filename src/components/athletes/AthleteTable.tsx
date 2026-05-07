'use client'

import { useState } from 'react'
import type { Athlete } from '@/types/athlete'
import AthleteFilters from './AthleteFilters'
import AthleteRow from './AthleteRow'

interface AthleteTableProps {
  athletes: Athlete[]
  events: string[]
  countries: Array<{ countryCode: string; nationality: string }>
}

export default function AthleteTable({ athletes, events, countries }: AthleteTableProps) {
  const [filtered, setFiltered] = useState<Athlete[]>(athletes)

  return (
    <div>
      <AthleteFilters
        athletes={athletes}
        events={events}
        countries={countries}
        onFilter={setFiltered}
      />

      {/* Column headers */}
      <div className="flex items-center gap-4 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-text-muted border-b border-border">
        <span className="w-7 text-right shrink-0">#</span>
        <span className="w-9 shrink-0" />
        <span className="flex-1">Athlete</span>
        <span className="hidden md:block w-40 shrink-0">Events</span>
        <span className="hidden sm:block w-16 text-center shrink-0">WRs</span>
        <span className="hidden sm:block w-16 text-center shrink-0">Olympic</span>
        <span className="hidden lg:block w-16 text-center shrink-0">World</span>
        <span className="shrink-0 w-16">Status</span>
      </div>

      <div className="flex flex-col divide-y divide-border rounded-b-lg overflow-hidden border-b border-l border-r border-border">
        {filtered.length === 0 ? (
          <div className="flex items-center justify-center py-12 text-text-muted text-sm">
            No athletes match your filters.
          </div>
        ) : (
          filtered.map((athlete, i) => (
            <AthleteRow key={athlete.slug} athlete={athlete} rank={i + 1} />
          ))
        )}
      </div>

      <p className="mt-3 text-xs text-text-muted">
        Showing {filtered.length} of {athletes.length} athletes
      </p>
    </div>
  )
}
