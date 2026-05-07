import Link from 'next/link'
import { Users, Trophy, Medal, LayoutDashboard, LogOut } from 'lucide-react'

const ADMIN_NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/athletes', label: 'Athletes', icon: Users },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-56 shrink-0 border-r border-border bg-bg-surface flex flex-col">
        <div className="px-4 py-4 border-b border-border">
          <p className="text-xs font-semibold uppercase tracking-wider text-text-muted">Admin Panel</p>
          <p className="text-sm font-bold text-accent mt-0.5">EliteTrack</p>
        </div>

        <nav className="flex-1 px-2 py-3 space-y-0.5">
          {ADMIN_NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-bg-elevated transition-colors"
            >
              <Icon size={15} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="px-2 py-3 border-t border-border">
          <Link
            href="/admin/login"
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-text-muted hover:text-accent transition-colors"
          >
            <LogOut size={15} />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 bg-bg-primary overflow-auto">
        {children}
      </main>
    </div>
  )
}
