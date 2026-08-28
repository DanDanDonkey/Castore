# Castore Consulting — agent rules

## Copy
- British English. Sentence case for headings.
- No em dashes. Use commas, colons, parentheses, or split the sentence.
- No "not X, but Y" constructions.
- No filler adjectives (cutting-edge, world-class, seamless, leverage as a verb).
- Active voice. A button says what happens: "Send enquiry", never "Submit".
- Action names stay constant through a flow: a button that says "Apply" produces a confirmation that says "Applied".

## Facts
- Never write a number into a component. Import from `content/facts.ts`.
- Never add to `facts.ts` without a `source` field.
- Chart series live in `content/charts.ts` and must be sourced. Do not invent prior years.
- If a needed number is absent, stop and ask. Do not estimate.

## Components
- Reach for shadcn/ui first.
- Kokonut gradient button: primary CTAs only, max two per page. Default variant is `electric`.
- Bklit: charts on `/capabilities` and `/styleguide` only. Not for layout.
- Motion is the only animation library. Do not install GSAP or Anime.js.
- Every animation respects prefers-reduced-motion.
- React Bits Pro is not licensed for this repo. Prefer the free MIT React Bits library if a hero shader is needed later.

## Quality floor
- Responsive from 360px.
- Visible keyboard focus on every interactive element.
- No layout shift on font load.
- Server components by default. "use client" only where interaction requires it.
