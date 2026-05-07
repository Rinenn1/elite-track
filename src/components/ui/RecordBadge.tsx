import { getRecordStatusType } from '@/lib/utils'

interface RecordBadgeProps {
  status: string
}

export default function RecordBadge({ status }: RecordBadgeProps) {
  const type = getRecordStatusType(status)

  const styles = {
    current: 'bg-accent/10 text-accent border border-accent/25',
    former: 'bg-bg-elevated text-text-muted border border-border',
    'world-best': 'bg-blue-500/10 text-blue-500 border border-blue-500/25',
    olympic: 'bg-blue-500/10 text-blue-500 border border-blue-500/25',
  }

  const labels = {
    current: 'Current WR',
    former: 'Former WR',
    'world-best': 'World Best',
    olympic: 'Olympic Record',
  }

  return (
    <span className={`inline-flex items-center text-xs px-2 py-0.5 rounded font-medium ${styles[type]}`}>
      {labels[type]}
    </span>
  )
}
