# Castore Consulting

Prototype website for Castore Consulting (LSESU). Next.js 15, Tailwind v4, shadcn/ui, Bklit charts.

## What this branch is

Foundation plus the content backend, then `/impact` as the first page.

- Design tokens from the June 2026 Impact Report
- Typed content in `content/` (facts, cycles, people, case-study stubs)
- Bklit charts bound to those files
- `/styleguide` (noindex) for visual regression
- `/impact` as the first marketing page

Homepage, `/work`, careers, forms, and deploy are later PRs, one page at a time. Read `BRIEF.md` before starting a new page.

## Scripts

```bash
npm install
npm run dev
npm test
npm run lint
npm run build
```

## Editing content

- Numbers: `content/facts.ts` (every entry needs `source`)
- Chart series: `content/charts.ts`
- Application cycle open/closed: two dates in `content/cycles.ts`
- Committee: `content/people/2026-27.ts`
- Case studies: copy `content/case-studies/_template.mdx`

## Fonts

Self-hosted in `fonts/` via `next/font/local`. Geist Sans, Geist Mono, Instrument Serif.
