import Link from 'next/link'
import { Zap } from 'lucide-react'

const FOOTER_LINKS = [
  {
    heading: 'Browse',
    links: [
      { href: '/athletes', label: 'Athletes' },
      { href: '/records', label: 'World Records' },
      { href: '/awards', label: 'Awards' },
      { href: '/countries', label: 'Countries' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-bg-surface mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row gap-8 justify-between">
          {/* Brand */}
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <span className="flex items-center justify-center w-7 h-7 rounded bg-accent text-white">
                <Zap size={14} />
              </span>
              <span className="text-text-primary">
                Elite<span className="text-accent">Track</span>
              </span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed">
              The definitive database for track & field athletes. World records, Olympic medals, career stats, and full biographies.
            </p>
          </div>

          {/* Links */}
          {FOOTER_LINKS.map(section => (
            <div key={section.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                {section.heading}
              </h3>
              <ul className="flex flex-col gap-2">
                {section.links.map(link => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-muted">
          <p>© {new Date().getFullYear()} EliteTrack. All rights reserved.</p>
          <p>Data for educational and informational purposes only.</p>
        </div>
      </div>
    </footer>
  )
}
