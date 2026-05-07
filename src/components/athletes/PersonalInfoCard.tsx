import { formatDate } from '@/lib/utils'
import type { Athlete } from '@/types/athlete'

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-2.5 border-b border-border last:border-0">
      <span className="text-xs text-text-muted uppercase tracking-wide shrink-0">{label}</span>
      <span className="text-sm text-text-primary text-right">{value}</span>
    </div>
  )
}

export default function PersonalInfoCard({ athlete }: { athlete: Athlete }) {
  const { dateOfBirth, dateOfDeath, causeOfDeath, placeOfBirth, nationality, height, weight, events, coach, club, retiredYear } = athlete

  return (
    <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-bg-elevated">
        <h2 className="text-sm font-semibold text-text-primary">Personal Information</h2>
      </div>
      <div className="px-4 py-1">
        <Row label="Date of Birth" value={formatDate(dateOfBirth)} />
        {dateOfDeath && (
          <Row label="Date of Death" value={formatDate(dateOfDeath)} />
        )}
        {causeOfDeath && (
          <Row label="Cause of Death" value={<span className="text-text-secondary">{causeOfDeath}</span>} />
        )}
        <Row label="Place of Birth" value={placeOfBirth} />
        <Row label="Nationality" value={nationality} />
        <Row label="Height" value={`${height.cm} cm (${height.ft})`} />
        <Row label="Weight" value={`${weight.kg} kg (${weight.lbs} lbs)`} />
        <Row label="Events" value={events.join(', ')} />
        <Row label="Coach" value={coach} />
        <Row label="Club / Team" value={club} />
        {retiredYear && (
          <Row label="Retired" value={retiredYear.toString()} />
        )}
      </div>
    </div>
  )
}
