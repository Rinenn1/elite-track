import { getAthleteBySlug, getAllAthletes } from '@/lib/data/athletes'
import { notFound } from 'next/navigation'
import AthleteForm from '@/components/admin/AthleteForm'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllAthletes().map(a => ({ slug: a.slug }))
}

export default async function EditAthletePage({ params }: PageProps) {
  const { slug } = await params
  const athlete = getAthleteBySlug(slug)
  if (!athlete) notFound()

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Edit Athlete</h1>
        <p className="text-text-secondary text-sm mt-1">{athlete.name}</p>
      </div>
      <AthleteForm athlete={athlete} />
    </div>
  )
}
