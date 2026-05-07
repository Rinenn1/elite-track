import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getAllAthletes, getAthleteBySlug, getSimilarAthletes } from '@/lib/data/athletes'
import AthleteHero from '@/components/athletes/AthleteHero'
import PersonalInfoCard from '@/components/athletes/PersonalInfoCard'
import BioSection from '@/components/athletes/BioSection'
import WorldRecordsTable from '@/components/athletes/WorldRecordsTable'
import AwardsTimeline from '@/components/athletes/AwardsTimeline'
import CompetitionHistory from '@/components/athletes/CompetitionHistory'
import CareerStatsCard from '@/components/athletes/CareerStatsCard'
import AthleteRow from '@/components/athletes/AthleteRow'
import Link from 'next/link'
import { ChevronLeft } from 'lucide-react'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const athletes = getAllAthletes()
  return athletes.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const athlete = getAthleteBySlug(slug)
  if (!athlete) return {}
  return {
    title: athlete.name,
    description: `${athlete.name} — ${athlete.sport} athlete. World records, awards, career stats and full biography.`,
  }
}

export default async function AthleteProfilePage({ params }: PageProps) {
  const { slug } = await params
  const athlete = getAthleteBySlug(slug)
  if (!athlete) notFound()

  const similar = getSimilarAthletes(athlete, 3)

  return (
    <div>
      {/* Hero */}
      <AthleteHero athlete={athlete} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back link */}
        <Link
          href="/athletes"
          className="inline-flex items-center gap-1 text-sm text-text-muted hover:text-accent transition-colors mb-6"
        >
          <ChevronLeft size={14} />
          All Athletes
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar: personal info */}
          <div className="lg:col-span-1 space-y-4">
            <PersonalInfoCard athlete={athlete} />
            <CareerStatsCard stats={athlete.careerStats} />
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <BioSection bio={athlete.bio} />
            <WorldRecordsTable records={athlete.worldRecords} />
            <AwardsTimeline awards={athlete.awards} />
            <CompetitionHistory results={athlete.competitionHistory} />
          </div>
        </div>

        {/* Similar athletes */}
        {similar.length > 0 && (
          <div className="mt-12">
            <h2 className="text-lg font-semibold text-text-primary mb-4">Similar Athletes</h2>
            <div className="rounded-lg border border-border overflow-hidden divide-y divide-border">
              {similar.map((a, i) => (
                <AthleteRow key={a.slug} athlete={a} rank={i + 1} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
