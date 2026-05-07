'use client'

import { useState, useTransition } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import type { Athlete } from '@/types/athlete'

interface Filters {
  search: string
  event: string
  country: string
  status: string
}

interface AthleteFiltersProps {
  athletes: Athlete[]
  events: string[]
  countries: Array<{ countryCode: string; nationality: string }>
  onFilter: (filtered: Athlete[]) => void
}

export default function AthleteFilters({ athletes, events, countries, onFilter }: AthleteFiltersProps) {
  const [filters, setFilters] = useState<Filters>({ search: '', event: '', country: '', status: '' })
  const [, startTransition] = useTransition()

  function applyFilters(next: Filters) {
    setFilters(next)
    startTransition(() => {
      let result = athletes
      if (next.search) {
        const q = next.search.toLowerCase()
        result = result.filter(a =>
          a.name.toLowerCase().includes(q) ||
          (a.nickname?.toLowerCase().includes(q) ?? false)
        )
      }
      if (next.event) result = result.filter(a => a.events.includes(next.event))
      if (next.country) result = result.filter(a => a.countryCode === next.country)
      if (next.status) result = result.filter(a => a.status === next.status)
      onFilter(result)
    })
  }

  function update(key: keyof Filters, value: string) {
    applyFilters({ ...filters, [key]: value })
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-5">
      {/* Search */}
      <div className="relative flex-1">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          placeholder="Search athletes..."
          value={filters.search}
          onChange={e => update('search', e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-border bg-bg-surface text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
        />
      </div>

      {/* Event filter */}
      <select
        value={filters.event}
        onChange={e => update('event', e.target.value)}
        className="px-3 py-2 text-sm rounded-lg border border-border bg-bg-surface text-text-secondary focus:outline-none focus:border-accent transition-colors"
      >
        <option value="">All Events</option>
        {events.map(ev => (
          <option key={ev} value={ev}>{ev}</option>
        ))}
      </select>

      {/* Country filter */}
      <select
        value={filters.country}
        onChange={e => update('country', e.target.value)}
        className="px-3 py-2 text-sm rounded-lg border border-border bg-bg-surface text-text-secondary focus:outline-none focus:border-accent transition-colors"
      >
        <option value="">All Countries</option>
        {countries.map(c => (
          <option key={c.countryCode} value={c.countryCode}>{c.nationality}</option>
        ))}
      </select>

      {/* Status filter */}
      <select
        value={filters.status}
        onChange={e => update('status', e.target.value)}
        className="px-3 py-2 text-sm rounded-lg border border-border bg-bg-surface text-text-secondary focus:outline-none focus:border-accent transition-colors"
      >
        <option value="">All Status</option>
        <option value="active">Active</option>
        <option value="retired">Retired</option>
        <option value="deceased">Deceased</option>
      </select>
    </div>
  )
}
