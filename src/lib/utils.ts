import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getCountryFlag(countryCode: string): string {
  return [...countryCode.toUpperCase()]
    .map(c => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65))
    .join('')
}

export function getNationalityShort(nationality: string): string {
  return nationality.replace(/\s*\(.*?\)\s*/g, '').trim()
}

export function getRecordStatusType(status: string): 'current' | 'former' | 'world-best' | 'olympic' {
  const s = status.toLowerCase()
  if (s.includes('olympic record') && !s.includes('former')) return 'olympic'
  if (s.includes('world best') || s.includes('world record') && s.includes('current')) return 'current'
  if (s.startsWith('current')) return 'current'
  if (s.startsWith('former')) return 'former'
  if (s.includes('world best')) return 'world-best'
  return 'current'
}

export function getMedalColor(medal: string | null): string {
  switch (medal) {
    case 'gold': return 'text-amber-400'
    case 'silver': return 'text-gray-400'
    case 'bronze': return 'text-amber-700'
    default: return 'text-text-secondary'
  }
}

export function getMedalEmoji(medal: string | null): string {
  switch (medal) {
    case 'gold': return '🥇'
    case 'silver': return '🥈'
    case 'bronze': return '🥉'
    default: return '—'
  }
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    olympic: 'Olympic Games',
    'world-championship': 'World Championships',
    'world-indoor': 'World Indoor Championships',
    honor: 'Honours & Awards',
    'marathon-major': 'World Marathon Majors',
    marathon: 'Marathons',
    commonwealth: 'Commonwealth Games',
    'diamond-league': 'Diamond League',
    regional: 'Regional Championships',
  }
  return labels[category] ?? category
}

export function getStatusLabel(status: string): string {
  switch (status) {
    case 'active': return 'Active'
    case 'retired': return 'Retired'
    case 'deceased': return 'Deceased'
    default: return status
  }
}
