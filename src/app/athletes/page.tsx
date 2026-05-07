import type { Metadata } from 'next'
import { getAllAthletes, getUniqueEvents, getUniqueCountries } from '@/lib/data/athletes'
import AthleteTable from '@/components/athletes/AthleteTable'

export const metadata: Metadata = {
  title: 'Athletes',
  description: 'Browse all track & field athletes in the EliteTrack database.',
}

export default function AthletesPage() {
  const athletes = getAllAthletes()
  const events = getUniqueEvents()
  const countries = getUniqueCountries().map(c => ({ countryCode: c.countryCode, nationality: c.nationality }))

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Athletes</h1>
        <p className="text-text-secondary text-sm mt-1">
          {athletes.length} track & field athletes — world records, medals, and full career data
        </p>
      </div>

      <AthleteTable athletes={athletes} events={events} countries={countries} />
    </div>
  )
}
