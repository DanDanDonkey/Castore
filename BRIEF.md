# Castore Consulting — website rebuild brief

Status: draft 1, August 2026. Working document for the 26/27 committee and for coding agents.

Read `AGENTS.md` before editing UI copy or facts.

## Decisions locked for this prototype

- Full site, not a pilot. This PR is backend + `/impact` only; remaining routes follow one page per PR.
- Brand: Impact Report system. Navy `#000342`, electric `#2027FF`, periwinkle tints. Crimson is retired.
- Public price line: pro bono, plus a small commitment fee (commitment device, not a price). No £250. No "99% less cost".
- Student applications stay off Supabase for now. Forms come later (Phase 4a: Google Form handoff).
- React Bits Pro is not in the repo. No personal licence key.

Still blocked later: domain/Wix account (President), named technical successor on the repo, case-study clearance for Google indexing.

## Facts rule

Every number on the site is declared in `content/facts.ts` with a `source` (and `asOf` where it ages). Chart series live in `content/charts.ts`. Claims that conflict across the pitch deck and Impact Report stay out until a human resolves them:

- Acceptance rate: use 19% (report), not the deck's 10%
- Hours per project: do not use "100+ hours each"
- Years since founding: founded 2018; do not print "7 years" or "eight years" as a slogan
- Institution ranking and the two 97% metrics: out until sourced and disambiguated

## Stack

Next.js 15 App Router, TypeScript, Tailwind v4, shadcn/ui, Motion (via Bklit), Bklit charts, Kokonut gradient button. Vercel later. No Supabase in this prototype.

## Routes in this prototype

- `/` placeholder (cycle state + positioning)
- `/capabilities` pillars, eight-week structure, and 2025 impact data (Bklit)
- `/partnerships` named partners
- `/people` 26/27 committee
- `/careers` roles and cycle timeline
- `/about` founding year and price line
- `/styleguide` noindex visual check
- `/impact` redirects to `/capabilities`

Primary nav is the Kokonut morphic navbar.

Redirects to add in the SEO pass:

- `/contact-us` → `/contact`
- `/associate` → `/careers/consultant`
- `/venture-capital-analyst` → `/careers/analyst`
- `/project-manager` → `/careers/project-manager`

## Component jobs

| Source | Job |
|---|---|
| shadcn/ui | Structure |
| Kokonut | Primary CTA only, max two per page |
| Bklit | Charts on `/impact` (and styleguide specimens) |
| Motion | Animation library. Do not add Anime.js or GSAP |
| React Bits (free, later) | Homepage hero shader |

## Content layout

```
content/
  facts.ts
  charts.ts
  cycles.ts
  people/2026-27.ts
  people/alumni.ts
  case-studies/*.mdx
  roles/*.mdx
```
