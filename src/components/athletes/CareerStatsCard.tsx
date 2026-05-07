import type { CareerStats } from '@/types/athlete'

const STAT_LABELS: Record<string, string> = {
  olympicGolds: 'Olympic Golds',
  olympicSilvers: 'Olympic Silvers',
  olympicBronzes: 'Olympic Bronzes',
  worldChampionshipGolds: 'World Championship Golds',
  worldChampionshipSilvers: 'World Championship Silvers',
  worldChampionshipBronzes: 'World Championship Bronzes',
  worldIndoorGolds: 'World Indoor Golds',
  diamondLeagueFinalWins: 'Diamond League Wins',
  ncaaTitles: 'NCAA Titles',
  marathonsRun: 'Marathons Run',
  marathonsWon: 'Marathons Won',
  worldRecordsSet: 'World Records Set',
  usChampionships: 'US Championship Titles',
}

const STAT_COLORS: Record<string, string> = {
  olympicGolds: 'text-amber-400',
  olympicSilvers: 'text-gray-400',
  olympicBronzes: 'text-amber-700',
  worldChampionshipGolds: 'text-amber-400',
  worldChampionshipSilvers: 'text-gray-400',
  worldChampionshipBronzes: 'text-amber-700',
}

export default function CareerStatsCard({ stats }: { stats: CareerStats }) {
  const statKeys = Object.keys(STAT_LABELS).filter(
    k => (stats as Record<string, unknown>)[k] != null
  )

  const personalBests = stats.personalBests
  const hasPBs = personalBests && Object.keys(personalBests).length > 0
  const hasStats = statKeys.length > 0

  if (!hasStats && !hasPBs) return null

  return (
    <div className="rounded-lg border border-border bg-bg-surface overflow-hidden">
      <div className="px-4 py-3 border-b border-border bg-bg-elevated">
        <h2 className="text-sm font-semibold text-text-primary">Career Statistics</h2>
      </div>

      <div className="p-4 space-y-4">
        {/* Key stats */}
        {hasStats && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {statKeys.map(key => {
              const value = (stats as Record<string, number>)[key]
              return (
                <div key={key} className="rounded-lg border border-border bg-bg-elevated p-3 text-center">
                  <p className={`text-2xl font-bold ${STAT_COLORS[key] ?? 'text-text-primary'}`}>
                    {value}
                  </p>
                  <p className="text-[11px] text-text-muted mt-0.5 leading-tight">{STAT_LABELS[key]}</p>
                </div>
              )
            })}
          </div>
        )}

        {/* Personal bests */}
        {hasPBs && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
              Personal Bests
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {Object.entries(personalBests).map(([event, time]) => (
                <div key={event} className="flex items-center justify-between rounded border border-border bg-bg-elevated px-3 py-2">
                  <span className="text-xs text-text-muted">{event}</span>
                  <span className="text-sm font-mono font-semibold text-text-primary">{time}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
