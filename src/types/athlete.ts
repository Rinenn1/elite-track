export interface WorldRecord {
  event: string
  record: string
  date: string
  location: string | null
  competition: string | null
  status: string
}

export type AwardCategory =
  | 'olympic'
  | 'world-championship'
  | 'world-indoor'
  | 'honor'
  | 'marathon-major'
  | 'marathon'
  | 'commonwealth'
  | 'diamond-league'
  | 'regional'

export interface Award {
  year: number
  title: string
  event?: string
  competition?: string
  location?: string
  category: AwardCategory
}

export interface PersonalBests {
  [event: string]: string
}

export interface CareerStats {
  olympicGolds?: number
  olympicSilvers?: number
  olympicBronzes?: number
  worldChampionshipGolds?: number
  worldChampionshipSilvers?: number
  worldChampionshipBronzes?: number
  worldIndoorGolds?: number
  diamondLeagueFinalWins?: number
  ncaaTitles?: number
  marathonsRun?: number
  marathonsWon?: number
  worldRecordsSet?: number
  usChampionships?: number
  personalBests?: PersonalBests
}

export interface CompetitionResult {
  year: number
  competition: string
  event: string
  result: string
  place: number | null
  medal: 'gold' | 'silver' | 'bronze' | null
}

export interface Social {
  instagram?: string
  twitter?: string
  wikipedia?: string
}

export interface Height {
  cm: number
  ft: string
}

export interface Weight {
  kg: number
  lbs: number
}

export type AthleteStatus = 'active' | 'retired' | 'deceased'

export interface Athlete {
  id: string
  slug: string
  name: string
  nickname: string | null
  photo: string
  dateOfBirth: string
  placeOfBirth: string
  dateOfDeath?: string
  causeOfDeath?: string
  nationality: string
  countryCode: string
  height: Height
  weight: Weight
  sport: string
  events: string[]
  status: AthleteStatus
  retiredYear: number | null
  coach: string
  club: string
  social: Social
  bio: string
  worldRecords: WorldRecord[]
  awards: Award[]
  careerStats: CareerStats
  competitionHistory: CompetitionResult[]
}

export interface AthleteWithRecord {
  athlete: Athlete
  record: WorldRecord
}

export interface AthleteWithAward {
  athlete: Athlete
  award: Award
}

export interface SiteStats {
  athletes: number
  worldRecords: number
  awards: number
  countries: number
}
