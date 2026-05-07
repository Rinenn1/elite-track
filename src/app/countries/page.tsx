import type { Metadata } from 'next'
import Link from 'next/link'
import { getUniqueCountries } from '@/lib/data/athletes'
import { getCountryFlag, getNationalityShort } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Countries',
  description: 'Browse track & field athletes by country.',
}

export default function CountriesPage() {
  const countries = getUniqueCountries()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Countries</h1>
        <p className="text-text-secondary text-sm mt-1">
          Athletes from {countries.length} countries
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {countries.map(({ countryCode, nationality, count }) => (
          <Link
            key={countryCode}
            href={`/countries/${countryCode}`}
            className="group flex items-center gap-3 p-4 rounded-lg border border-border bg-bg-surface hover:border-accent/40 transition-colors"
          >
            <span className="text-3xl">{getCountryFlag(countryCode)}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary group-hover:text-accent transition-colors truncate">
                {getNationalityShort(nationality)}
              </p>
              <p className="text-xs text-text-muted mt-0.5">
                {count} athlete{count !== 1 ? 's' : ''}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
