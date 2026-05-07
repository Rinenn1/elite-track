import type { SiteStats } from '@/types/athlete'
import Link from 'next/link'

const statConfig = [
  { key: 'athletes', label: 'Athletes', href: '/athletes' },
  { key: 'worldRecords', label: 'World Records', href: '/records' },
  { key: 'awards', label: 'Awards & Medals', href: '/awards' },
  { key: 'countries', label: 'Countries', href: '/countries' },
] as const

export default function HeroStats({ stats }: { stats: SiteStats }) {
  return (
    <section className="bg-bg-surface border-b border-border py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statConfig.map(({ key, label, href }) => (
            <Link
              key={key}
              href={href}
              className="group flex flex-col gap-0.5 rounded-lg border border-border bg-bg-elevated p-4 hover:border-accent/40 transition-colors"
            >
              <span className="text-2xl font-bold text-text-primary group-hover:text-accent transition-colors">
                {stats[key].toLocaleString()}
              </span>
              <span className="text-xs text-text-muted uppercase tracking-wide">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
