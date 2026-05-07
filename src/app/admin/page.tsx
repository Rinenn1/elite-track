import { getSiteStats } from '@/lib/data/athletes'
import Link from 'next/link'
import { Users, Award, Globe, Zap, Plus } from 'lucide-react'

export default function AdminDashboard() {
  const stats = getSiteStats()

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary text-sm mt-1">Manage your EliteTrack athlete database</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Athletes', value: stats.athletes, icon: Users, color: 'text-blue-400' },
          { label: 'World Records', value: stats.worldRecords, icon: Zap, color: 'text-accent' },
          { label: 'Awards', value: stats.awards, icon: Award, color: 'text-amber-400' },
          { label: 'Countries', value: stats.countries, icon: Globe, color: 'text-green-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="rounded-lg border border-border bg-bg-surface p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon size={16} className={color} />
              <span className="text-xs text-text-muted uppercase tracking-wide">{label}</span>
            </div>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-text-primary mb-3">Quick Actions</h2>
        <div className="flex gap-3 flex-wrap">
          <Link
            href="/admin/athletes/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-sm font-medium transition-colors"
          >
            <Plus size={15} />
            Add Athlete
          </Link>
          <Link
            href="/admin/athletes"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-bg-surface hover:bg-bg-elevated text-text-primary text-sm font-medium transition-colors"
          >
            <Users size={15} />
            Manage Athletes
          </Link>
        </div>
      </div>

      {/* Note */}
      <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 p-4 text-sm text-amber-400">
        <strong>Backend not connected.</strong> Set <code className="font-mono text-xs bg-bg-elevated px-1 py-0.5 rounded">NEXT_PUBLIC_API_URL</code> in <code className="font-mono text-xs bg-bg-elevated px-1 py-0.5 rounded">.env.local</code> to connect to your backend API.
      </div>
    </div>
  )
}
