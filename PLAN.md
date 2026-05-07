# Athletes Showcase Site — Project Plan

---

## Design Decisions (confirmed)

| Decision | Choice |
|---|---|
| Sport focus | Single sport — Athletics / Track & Field |
| Visual theme | Dual mode — Dark + Light toggle |
| Accent color | Crimson / Red `#ef4444` |
| Homepage hero | Latest records & achievements feed |
| Athlete cards | Horizontal row (table/list style) |
| Navigation | Athletes · World Records · Awards · Countries |
| Compare feature | Phase 2 (skip for now) |
| Admin panel | Basic admin panel, connects to backend API |
| Admin auth | Stub login page now, wire to backend later |
| Backend | Built separately by you — frontend integrates via API |

---

## Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | **Next.js 14+ (App Router)** | SSG + SSR, dynamic routes, great SEO |
| Language | **TypeScript** | Type-safe data contracts between frontend and backend |
| Styling | **Tailwind CSS** | Fast dark/light theme implementation |
| UI Components | **shadcn/ui** | Pre-built accessible components, Tailwind-native |
| Data Fetching | **TanStack Query (React Query)** | Caching, loading states, background refetch — ideal for API integration |
| Theme | **next-themes** | Dead-simple dark/light toggle with no flash |
| Icons | **Lucide React** | Clean, consistent icon set |
| HTTP Client | **Axios** | Interceptors for auth tokens, base URL config |
| Fonts | **Inter (Google Fonts)** | Clean, modern — works for both dark and light |
| Deployment | **Vercel** | Zero-config for Next.js |

---

## Folder Structure

```
athletes-site/
│
├── public/
│   ├── images/
│   │   └── athletes/            # Athlete profile photos
│   ├── icons/                   # Sport-specific icons
│   └── favicon.ico
│
├── src/
│   │
│   ├── app/                     # Next.js App Router pages
│   │   ├── layout.tsx            # Root layout: ThemeProvider, Navbar, Footer
│   │   ├── page.tsx              # / → Homepage
│   │   │
│   │   ├── athletes/
│   │   │   ├── page.tsx          # /athletes → Listing page (table rows + filters)
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # /athletes/[slug] → Athlete profile
│   │   │
│   │   ├── records/
│   │   │   └── page.tsx          # /records → World Records browser
│   │   │
│   │   ├── awards/
│   │   │   └── page.tsx          # /awards → Awards & medals browser
│   │   │
│   │   ├── countries/
│   │   │   ├── page.tsx          # /countries → Country grid
│   │   │   └── [code]/
│   │   │       └── page.tsx      # /countries/[code] → Athletes by country
│   │   │
│   │   └── admin/               # Protected admin area
│   │       ├── layout.tsx        # Auth guard wrapper (checks token, redirects if none)
│   │       ├── page.tsx          # /admin → Dashboard (stats overview)
│   │       ├── login/
│   │       │   └── page.tsx      # /admin/login → Login form (stubbed for now)
│   │       └── athletes/
│   │           ├── page.tsx      # /admin/athletes → Manage athletes list
│   │           ├── new/
│   │           │   └── page.tsx  # /admin/athletes/new → Add athlete form
│   │           └── [slug]/
│   │               └── page.tsx  # /admin/athletes/[slug] → Edit athlete form
│   │
│   ├── components/
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar.tsx        # Top nav with links + theme toggle + search
│   │   │   ├── Footer.tsx
│   │   │   └── ThemeToggle.tsx   # Dark/light switch button
│   │   │
│   │   ├── home/
│   │   │   ├── LatestFeed.tsx    # Latest records/achievements feed (homepage hero)
│   │   │   ├── HeroStats.tsx     # Counters: X Athletes · Y Records · Z Awards
│   │   │   └── TopAthletes.tsx   # Top athletes leaderboard strip
│   │   │
│   │   ├── athletes/
│   │   │   ├── AthleteRow.tsx         # Single horizontal row card (listing page)
│   │   │   ├── AthleteTable.tsx       # Full sortable table of athlete rows
│   │   │   ├── AthleteFilters.tsx     # Sidebar filters (country, event, status)
│   │   │   ├── AthleteHero.tsx        # Profile page top: photo, name, flags, socials
│   │   │   ├── PersonalInfoCard.tsx   # DOB, birthplace, height, weight, etc.
│   │   │   ├── BioSection.tsx         # Biography paragraphs
│   │   │   ├── AwardsTimeline.tsx     # Awards/medals grouped by year, color coded
│   │   │   ├── WorldRecordsTable.tsx  # Records table with Current/Former WR badges
│   │   │   └── CompetitionHistory.tsx # Year-by-year results table
│   │   │
│   │   ├── records/
│   │   │   ├── RecordsTable.tsx       # Full records browser table
│   │   │   └── RecordBadge.tsx        # "Current WR" / "Former WR" / "Olympic Record" badge
│   │   │
│   │   ├── awards/
│   │   │   └── AwardsBrowser.tsx      # Filterable awards list
│   │   │
│   │   ├── admin/
│   │   │   ├── AdminSidebar.tsx       # Admin nav sidebar
│   │   │   ├── LoginForm.tsx          # Login form (stubbed — ready for backend auth)
│   │   │   └── AthleteForm.tsx        # Add/edit athlete form (sends to backend API)
│   │   │
│   │   └── ui/                  # Reusable primitive components
│   │       ├── Button.tsx
│   │       ├── Badge.tsx
│   │       ├── Table.tsx
│   │       ├── SearchBar.tsx
│   │       ├── FilterPanel.tsx
│   │       ├── MedalBadge.tsx    # Gold / Silver / Bronze color-coded badge
│   │       ├── StatCard.tsx      # Reusable stat counter card
│   │       └── CountryFlag.tsx   # Flag emoji or image wrapper
│   │
│   ├── lib/
│   │   │
│   │   ├── api/                 # ALL backend communication lives here
│   │   │   ├── client.ts         # Axios instance with base URL + auth token interceptor
│   │   │   ├── athletes.ts       # getAthletes(), getAthlete(slug), createAthlete(), updateAthlete(), deleteAthlete()
│   │   │   ├── records.ts        # getRecords(), getRecordsByAthlete()
│   │   │   └── awards.ts         # getAwards(), getAwardsByAthlete()
│   │   │
│   │   ├── utils/
│   │   │   ├── slugify.ts        # "Usain Bolt" → "usain-bolt"
│   │   │   ├── formatDate.ts     # "1986-08-21" → "August 21, 1986"
│   │   │   └── medalColor.ts     # "gold" → CSS class / color value
│   │   │
│   │   └── constants/
│   │       ├── events.ts         # Track & field event list (100m, 200m, etc.)
│   │       └── countries.ts      # Country codes + names + flag data
│   │
│   ├── types/                   # TypeScript interfaces — share these with backend
│   │   ├── athlete.ts            # Athlete, AthleteListItem, AthleteProfile
│   │   ├── record.ts             # WorldRecord
│   │   ├── award.ts              # Award, AwardCategory
│   │   └── api.ts                # ApiResponse<T>, PaginatedResponse<T>, ApiError
│   │
│   ├── hooks/                   # React Query data hooks
│   │   ├── useAthletes.ts        # useAthletes(filters), useAthlete(slug)
│   │   ├── useRecords.ts         # useRecords(filters)
│   │   ├── useAwards.ts
│   │   ├── useSearch.ts          # Global search hook
│   │   └── useAuth.ts            # Admin auth state (stubbed — reads token from storage)
│   │
│   ├── context/
│   │   └── AuthContext.tsx       # Admin auth context: token, user, login(), logout()
│   │
│   └── styles/
│       └── globals.css           # Tailwind base + CSS variables for light/dark themes
│
├── .env.local                    # NEXT_PUBLIC_API_URL=http://localhost:8000  (gitignored)
├── .env.example                  # Template: NEXT_PUBLIC_API_URL=https://your-backend.com
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── PLAN.md
```

---

## Backend Integration Points

These are the exact places the frontend connects to your backend. Everything else is pure UI.

### 1. Environment Variable
```
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000
```
Change this one value to point at any backend (local dev, staging, production).

### 2. API Client (`src/lib/api/client.ts`)
```ts
import axios from 'axios'

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
})

// Attach JWT token to every request (admin routes)
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})
```

### 3. API Functions (`src/lib/api/athletes.ts`)
```ts
// These functions call YOUR backend endpoints
// Swap the URL paths to match whatever routes you build

export const getAthletes  = () => apiClient.get('/athletes')
export const getAthlete   = (slug: string) => apiClient.get(`/athletes/${slug}`)
export const createAthlete = (data: AthleteFormData) => apiClient.post('/athletes', data)
export const updateAthlete = (slug: string, data: AthleteFormData) => apiClient.put(`/athletes/${slug}`, data)
export const deleteAthlete = (slug: string) => apiClient.delete(`/athletes/${slug}`)
```

### 4. Expected Backend Endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | `/athletes` | List all athletes (with optional query params for filter/sort) |
| GET | `/athletes/:slug` | Single athlete profile |
| POST | `/athletes` | Create athlete (admin only) |
| PUT | `/athletes/:slug` | Update athlete (admin only) |
| DELETE | `/athletes/:slug` | Delete athlete (admin only) |
| GET | `/records` | All world records |
| GET | `/records/:id` | Single record |
| GET | `/awards` | All awards |
| POST | `/admin/login` | Auth — returns JWT token |

### 5. Admin Panel Flow
```
User fills AthleteForm → POST /athletes (with JWT) → Backend writes to JSON file → 
Frontend invalidates React Query cache → Athlete list refreshes automatically
```

### 6. TypeScript Types (share with backend)
The types in `src/types/` define the shape of API responses. Share these with your backend so the JSON structure matches exactly.

---

## Page Designs

### Homepage `/`
```
[Navbar: Logo | Athletes | Records | Awards | Countries | Search | Theme Toggle]

[Hero Stats Bar]
  248 Athletes  ·  89 World Records  ·  1,240 Awards  ·  47 Countries

[Latest Records & Achievements Feed]  ← main hero section
  Each entry: event, record value, athlete name+flag, date, "Current WR" badge
  Filterable: All · New Records · New Awards · Milestones

[Top Athletes Strip]
  Horizontal scroll of top 5–10 athletes by record/award count

[Footer]
```

### Athletes Listing `/athletes`
```
[Filters bar: Search | Event | Country | Status: Active/Retired]
[Sort: Name | Most Records | Most Awards | Newest]

[Table — horizontal rows]
  # | Photo | Name + Country Flag | Events | Records | Awards | Status | →
  1   [img]  Usain Bolt  🇯🇲        100m 200m  3 WR     8 Gold   Retired  [View]
  2   [img]  Noah Lyles  🇺🇸        100m 200m  1 WR     5 Gold   Active   [View]
```

### Athlete Profile `/athletes/[slug]`
```
[Hero: Large photo | Name | Country flag | Events | Active/Retired badge | Social icons]

[Personal Info Card]           [Bio / About]
  Date of Birth                  Career biography paragraphs
  Place of Birth                 
  Height / Weight               
  Events                         
  Coach / Club                   

[World Records]  ← table with Current WR / Former WR / Olympic Record badges
  Event  |  Record  |  Date  |  Competition  |  Location  |  Status

[Awards & Medals Timeline]  ← grouped by Olympic / World / Continental
  Year  |  Award  |  Event  |  Competition  |  Location

[Competition History]  ← sortable/filterable
  Year  |  Competition  |  Event  |  Result  |  Place  |  Medal
```

### Admin Panel `/admin`
```
[Admin Sidebar: Dashboard | Athletes | Records | Awards | Logout]

[Dashboard]
  Quick stats + recent additions

[/admin/athletes]
  Table of all athletes + Edit / Delete actions + [+ Add Athlete] button

[/admin/athletes/new]  and  [/admin/athletes/[slug]]
  Full form: all athlete fields, world records section, awards section
  [Save] → POST/PUT to backend → backend writes to JSON
```

---

## UI Design System

### Colors (CSS Variables)
```css
/* Dark mode */
--bg-primary:    #0f0f0f;
--bg-surface:    #1a1a1a;
--bg-elevated:   #242424;
--border:        #2a2a2a;
--text-primary:  #f5f5f5;
--text-muted:    #9ca3af;
--accent:        #ef4444;   /* Crimson */
--accent-hover:  #dc2626;

/* Light mode */
--bg-primary:    #ffffff;
--bg-surface:    #f9fafb;
--bg-elevated:   #f3f4f6;
--border:        #e5e7eb;
--text-primary:  #111827;
--text-muted:    #6b7280;
--accent:        #ef4444;   /* Crimson stays same */
--accent-hover:  #dc2626;
```

### Medal Colors
```
Gold:   #f59e0b  bg-amber-400
Silver: #9ca3af  bg-gray-400
Bronze: #b45309  bg-amber-700
```

### Record Badges
```
Current World Record   →  Red pill badge (accent color)
Former World Record    →  Gray pill badge
Olympic Record         →  Blue pill badge
```

---

## Development Phases

### Phase 1 — Foundation
- [ ] Scaffold Next.js + Tailwind + TypeScript + shadcn/ui
- [ ] Set up theme (dark/light toggle with next-themes)
- [ ] Build layout: Navbar, Footer, ThemeToggle
- [ ] Set up API client + placeholder API functions
- [ ] Define all TypeScript types

### Phase 2 — Core Pages
- [ ] Athlete listing page (table rows + filters + search)
- [ ] Athlete profile page (all sections)
- [ ] Homepage (stats bar + latest feed + top athletes)

### Phase 3 — Directories
- [ ] World Records page
- [ ] Awards page
- [ ] Countries directory

### Phase 4 — Admin Panel
- [ ] Admin layout with sidebar + auth guard (stubbed login)
- [ ] Athlete management table
- [ ] Add / Edit athlete form (connects to backend)

### Phase 5 — Polish & Deploy
- [ ] SEO meta tags + Open Graph per athlete
- [ ] Responsive QA (mobile)
- [ ] Wire up real backend auth to admin login
- [ ] Deploy to Vercel

---

## Next Steps

1. Share your athlete JSON file → adapt TypeScript types to match
2. Confirm backend tech (Node/Express? Python/FastAPI? etc.) so expected endpoints are aligned
3. Run `npx create-next-app@latest athletes-site --typescript --tailwind --app` to scaffold
4. Build Phase 1 → Phase 2 in order
