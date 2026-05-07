import { getCountryFlag, getNationalityShort } from '@/lib/utils'
import StatusBadge from '@/components/ui/StatusBadge'
import { ExternalLink, Globe } from 'lucide-react'
import type { Athlete } from '@/types/athlete'

export default function AthleteHero({ athlete }: { athlete: Athlete }) {
  const { name, nickname, countryCode, nationality, events, status, social } = athlete

  return (
    <div className="bg-bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {/* Avatar */}
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-bg-elevated border-2 border-border flex items-center justify-center text-3xl font-bold text-text-secondary shrink-0">
            {name.charAt(0)}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            {/* Name row */}
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">{name}</h1>
              {nickname && (
                <span className="text-lg text-text-muted">"{nickname}"</span>
              )}
              <StatusBadge status={status} />
            </div>

            {/* Country + sport */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-text-secondary mb-3">
              <span className="flex items-center gap-1.5">
                <span className="text-base">{getCountryFlag(countryCode)}</span>
                <span>{getNationalityShort(nationality)}</span>
              </span>
              <span className="text-border">·</span>
              <span>{athlete.sport}</span>
            </div>

            {/* Events */}
            <div className="flex flex-wrap items-center gap-1.5 mb-4">
              {events.map(ev => (
                <span key={ev} className="text-xs px-2.5 py-1 rounded-full border border-border bg-bg-elevated text-text-secondary">
                  {ev}
                </span>
              ))}
            </div>

            {/* Socials */}
            {(social.instagram || social.twitter || social.wikipedia) && (
              <div className="flex items-center gap-2">
                {social.instagram && (
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded border border-border text-text-secondary hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <ExternalLink size={12} />
                    Instagram
                  </a>
                )}
                {social.twitter && (
                  <a
                    href={social.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded border border-border text-text-secondary hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <ExternalLink size={12} />
                    X / Twitter
                  </a>
                )}
                {social.wikipedia && (
                  <a
                    href={social.wikipedia}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded border border-border text-text-secondary hover:text-accent hover:border-accent/40 transition-colors"
                  >
                    <Globe size={12} />
                    Wikipedia
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
