## Lawly — Clone Contract Engine Prototype (2026-04-12)

### What was built
Standalone Next.js vaporware prototype — a fully clickable UI demo of the Clone Contract Engine. No real backend, no API calls, all data hardcoded. Purpose: stakeholder demo before real development begins.

### Tech
- Next.js 16 App Router, TypeScript strict mode
- Tailwind CSS v4
- No database, no auth, no external services

### Pages built

| Route | Description |
|-------|-------------|
| `/dashboard` | Summary cards (total/pending/completed/voided) + recent contracts table + New Contract CTA |
| `/contracts` | Full filterable contracts table — filter by tier, status, rep. Role-aware (admin sees all, sales rep sees own) |
| `/contracts/new` | 4-step wizard: Client Info → Deal Config → Review → Confirmation with fake PandaDoc card |
| `/contracts/[id]` | Contract detail: metadata, signing timeline stepper, View in PandaDoc + Open in Drive buttons |
| `/users` | 9-person user table — admin only, hidden from nav for sales rep |
| `/settings` | Placeholder integration status page |

### Role switcher
Sidebar footer toggles between two demo roles:
- **Erin Lawless (Admin)** — sees all contracts, Users page visible
- **Jenni Lynn (Sales)** — sees only her 2 contracts, Users page hidden from nav

### Files changed (all new)
- `lib/mockData.ts` — all fake data (12 contracts, 9 users, types, helpers)
- `lib/roleContext.tsx` — React context for role switching
- `components/Sidebar.tsx` — dark sidebar with nav + role switcher
- `components/StatusBadge.tsx` — status pill badges
- `components/TierBadge.tsx` — tier pill badges
- `app/globals.css` — clean global styles
- `app/layout.tsx` — root layout with RoleProvider + Sidebar
- `app/page.tsx` — redirects to /dashboard
- `app/dashboard/page.tsx`
- `app/contracts/page.tsx`
- `app/contracts/new/page.tsx`
- `app/contracts/[id]/page.tsx`
- `app/users/page.tsx`
- `app/settings/page.tsx`

### Migrations required
None — no database.

### TypeScript status
`npx tsc --noEmit` → 0 errors

### To run locally
```
cd ~/cpm/lawly
npm run dev
```
Then open http://localhost:3000

### Known issues / follow-up
- Role switch is in-memory only — resets on page refresh
- No real PandaDoc or Drive integration
- Settings page is a placeholder
