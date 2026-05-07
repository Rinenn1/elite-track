import { cn } from '@/lib/utils'

interface MedalBadgeProps {
  medal: 'gold' | 'silver' | 'bronze' | null
  className?: string
}

const styles = {
  gold: 'bg-amber-400/10 text-amber-400 border border-amber-400/25',
  silver: 'bg-gray-400/10 text-gray-400 border border-gray-400/25',
  bronze: 'bg-amber-700/10 text-amber-700 border border-amber-700/25',
}

const labels = {
  gold: '🥇 Gold',
  silver: '🥈 Silver',
  bronze: '🥉 Bronze',
}

export default function MedalBadge({ medal, className }: MedalBadgeProps) {
  if (!medal) return null
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded font-medium', styles[medal], className)}>
      {labels[medal]}
    </span>
  )
}
