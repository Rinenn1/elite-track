import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllAthletes, getAthletesByCountry, getUniqueCountries } from '@/lib/data/athletes'
import { getCountryFlag, getNationalityShort } from '@/lib/utils'
import AthleteRow from '@/components/athletes/AthleteRow'
import { ChevronLeft } from 'lucide-react'

interface PageProps {
  params: Promise<{ code: string }>
}

export async function generateStaticParams() {
  return getUniqueCountries().map(c => ({ code: c.countryCode }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params
  const athletes = getAthletesByCountry(code)
  if (athletes.length === 0) return {}
  const nationality = getNationalityShort(athletes[0].nationality)
  return {
    title: nationality,
    description: `${athletes.length} track & field athletes from ${nationality}`,
  }
}

export default async function CountryPage({ params }: PageProps) {
  const { code } = await params
  const athletes = getAthletesByCountry(code)
  if (athletes.length === 0) notFound()

  const nationality = getNationalityShort(athletes[0].nationality)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        href="/countries"
        className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-accent transition-colors mb-6"
      >
        <ChevronLeft size={14} />
        All Countries
      </Link>

      <div className="flex items-center gap-4 mb-6">
        <span className="text-5xl">{getCountryFlag(code)}</span>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">{nationality}</h1>
          <p className="text-text-secondary text-sm">{athletes.length} athlete{athletes.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="rounded-lg border border-border overflow-hidden divide-y divide-border">
        {athletes.map((athlete, i) => (
          <AthleteRow key={athlete.slug} athlete={athlete} rank={i + 1} />
        ))}
      </div>
    </div>
  )
}
