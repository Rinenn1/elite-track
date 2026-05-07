import AthleteForm from '@/components/admin/AthleteForm'

export default function NewAthletePage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-primary">Add Athlete</h1>
        <p className="text-text-secondary text-sm mt-1">
          Fill in the athlete details. This will POST to your backend API.
        </p>
      </div>
      <AthleteForm />
    </div>
  )
}
