import athletesData from '@/data/athletes.json'
import type { Athlete, AthleteWithRecord, AthleteWithAward, SiteStats } from '@/types/athlete'

const athletes = athletesData as unknown as Athlete[]

export function getAllAthletes(): Athlete[] {
  return athletes
}

export function getAthleteBySlug(slug: string): Athlete | undefined {
  return athletes.find(a => a.slug === slug)
}

export function getAthletesByCountry(countryCode: string): Athlete[] {
  return athletes.filter(a => a.countryCode === countryCode)
}

export function getSimilarAthletes(athlete: Athlete, limit = 3): Athlete[] {
  return athletes
    .filter(a => a.slug !== athlete.slug && a.sport === athlete.sport)
    .slice(0, limit)
}

export function getAllWorldRecords(): AthleteWithRecord[] {
  return athletes.flatMap(athlete =>
    athlete.worldRecords.map(record => ({ athlete, record }))
  )
}

export function getCurrentWorldRecords(): AthleteWithRecord[] {
  return getAllWorldRecords().filter(({ record }) =>
    record.status.toLowerCase().startsWith('current')
  )
}

export function getAllAwards(): AthleteWithAward[] {
  return athletes.flatMap(athlete =>
    athlete.awards.map(award => ({ athlete, award }))
  )
}

export function getRecentFeedItems(limit = 15): Array<{
  type: 'record' | 'award'
  date: string
  athlete: Athlete
  title: string
  subtitle: string
  badge: string
}> {
  const records = getCurrentWorldRecords().map(({ athlete, record }) => ({
    type: 'record' as const,
    date: record.date,
    athlete,
    title: `${record.event} World Record — ${record.record}`,
    subtitle: record.competition ?? record.location ?? '',
    badge: 'World Record',
  }))

  const olympicAwards = athletes.flatMap(athlete =>
    athlete.awards
      .filter(a => a.category === 'olympic' && a.title.includes('Gold'))
      .map(award => ({
        type: 'award' as const,
        date: `${award.year}-01-01`,
        athlete,
        title: award.title,
        subtitle: award.competition ?? '',
        badge: 'Olympic Gold',
      }))
  )

  return [...records, ...olympicAwards]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}

export function getUniqueCountries(): Array<{ countryCode: string; nationality: string; count: number }> {
  const countryMap = new Map<string, { nationality: string; count: number }>()
  for (const athlete of athletes) {
    const existing = countryMap.get(athlete.countryCode)
    if (existing) {
      existing.count++
    } else {
      countryMap.set(athlete.countryCode, { nationality: athlete.nationality, count: 1 })
    }
  }
  return Array.from(countryMap.entries())
    .map(([countryCode, data]) => ({ countryCode, ...data }))
    .sort((a, b) => b.count - a.count)
}

export function getUniqueEvents(): string[] {
  const events = new Set(athletes.flatMap(a => a.events))
  return Array.from(events).sort()
}

export function getSiteStats(): SiteStats {
  return {
    athletes: athletes.length,
    worldRecords: getCurrentWorldRecords().length,
    awards: athletes.flatMap(a => a.awards).length,
    countries: new Set(athletes.map(a => a.countryCode)).size,
  }
}

export function getTopAthletes(limit = 5): Athlete[] {
  return [...athletes]
    .sort((a, b) => {
      const aGolds = (a.careerStats.olympicGolds ?? 0) + (a.careerStats.worldChampionshipGolds ?? 0)
      const bGolds = (b.careerStats.olympicGolds ?? 0) + (b.careerStats.worldChampionshipGolds ?? 0)
      return bGolds - aGolds
    })
    .slice(0, limit)
}
