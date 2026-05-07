import type { AthleteStatus } from '@/types/athlete'

const styles: Record<AthleteStatus, string> = {
  active: 'bg-green-500/10 text-green-500 border border-green-500/20',
  retired: 'bg-bg-elevated text-text-muted border border-border',
  deceased: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
}

const labels: Record<AthleteStatus, string> = {
  active: 'Active',
  retired: 'Retired',
  deceased: 'Deceased',
}

export default function StatusBadge({ status }: { status: AthleteStatus }) {
  return (
    <span className={`inline-flex items-center text-xs px-2 py-0.5 rounded font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  )
}
