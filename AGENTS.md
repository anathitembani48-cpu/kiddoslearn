# AGENTS.md

This document provides an overview of the KiddoLearn project structure for developers and AI agents.

## Project Overview

KiddoLearn is a colorful, interactive learning website for kids covering nursery rhymes, numbers 1–20, and the A–Z alphabet. Built with TanStack Start (React 19) and Tailwind CSS v4, deployed on Netlify. All content is hardcoded in `src/data/` — there is no backend or database.

## Key Directories

```
src/
  data/           # Hardcoded content arrays (rhymes, numbers, alphabet)
  routes/         # File-based TanStack Router pages
    __root.tsx    # Root layout: rainbow nav bar + footer wrapping all pages
    index.tsx     # Home page with 3 section cards
    rhymes/
      index.tsx   # Rhyme listing grid (8 rhymes)
      $rhymeId.tsx # Individual rhyme detail (dynamic route)
    numbers/
      index.tsx   # Interactive 1–20 number grid (useState for spotlight)
    spelling/
      index.tsx   # A–Z alphabet grid (useState for selected letter)
  styles.css      # Global styles: Tailwind import, Google Fonts, custom animations
```

## Routing

File-based routing via `@tanstack/react-router`. Route files export a `Route` created with `createFileRoute('/<path>')`. Dynamic segments use `$paramName` in filenames (e.g. `$rhymeId.tsx`).

## Styling Conventions

- **Tailwind CSS v4** — uses `@import "tailwindcss"` (not `@tailwind` directives)
- **Fonts** — `Fredoka One` for all headings/display text, `Nunito` for body. Applied via inline `style` props or the `h1, h2, h3` selector in `styles.css`
- **Colors** — Deliberately bright and varied; each section has its own gradient palette (pink for rhymes, blue for numbers, green for spelling)
- **Custom animations** — Defined in `styles.css` as `@keyframes` with corresponding `.animate-*` class helpers: `bounce-gentle`, `float`, `sparkle`, `slide-up`, `pop-in`, `wiggle`, `rainbow-bg`, `spin-slow`
- **No dark mode** — App is always light/bright; no `dark:` variants used

## Data Structure

Each data file exports a typed array:

- `src/data/rhymes.ts` — `Rhyme[]` with `id`, `title`, `emoji`, `preview`, `lines[]`, `color` (Tailwind gradient classes)
- `src/data/numbers.ts` — `NumberEntry[]` with `numeral`, `word`, `emoji`, `dots[]`, `gradient`
- `src/data/alphabet.ts` — `AlphabetEntry[]` with `letter`, `word`, `emoji`, `color`

## Adding Content

- **New rhyme**: Add an entry to `src/data/rhymes.ts`. The `id` becomes the URL param (`/rhymes/<id>`).
- **New alphabet word/emoji**: Edit the matching entry in `src/data/alphabet.ts`.
- **New section**: Create a new directory under `src/routes/` with an `index.tsx`, add a nav link in `__root.tsx`, and add a card in `src/routes/index.tsx`.

## Non-obvious Decisions

- The `animate-slide-up` cards use `opacity: 0` as an inline style and rely on `animation-fill-mode: forwards` in the keyframe to end at `opacity: 1`. This is intentional — it enables staggered entrance animations without a flash.
- `products/` routes from the original template scaffold remain in the repo but are not linked from the nav or home page; they are effectively orphan routes.
- All interactive state (selected number, selected letter) is local to each page component — no global state management.
