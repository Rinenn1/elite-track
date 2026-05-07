import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'muted' | 'purple'
  size?: 'sm' | 'md'
  className?: string
}

const variants = {
  default: 'bg-bg-elevated text-text-secondary border border-border',
  accent: 'bg-accent/10 text-accent border border-accent/20',
  success: 'bg-green-500/10 text-green-500 border border-green-500/20',
  warning: 'bg-amber-500/10 text-amber-500 border border-amber-500/20',
  muted: 'bg-bg-elevated text-text-muted border border-border',
  purple: 'bg-purple-500/10 text-purple-500 border border-purple-500/20',
}

const sizes = {
  sm: 'text-[10px] px-1.5 py-0.5',
  md: 'text-xs px-2 py-0.5',
}

export default function Badge({ children, variant = 'default', size = 'md', className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center rounded font-medium', variants[variant], sizes[size], className)}>
      {children}
    </span>
  )
}
