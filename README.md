# Ranit Saha — Portfolio (Streaming-UI style)

A dark, streaming-service-style portfolio — hero banner, horizontal scrolling rows, hover-preview cards, and a "More Info" modal — built entirely from the content of a single resume data file, kept in one place at `src/data/resume.ts`.

This is an original UI inspired by the *browsing pattern* of streaming apps (hero banner + carousels + hover previews) — it does not use any streaming service's logo, wordmark, or brand colors.

## Stack

- **React 19 + TypeScript + Vite**
- **Tailwind CSS v4**
- **Framer Motion** for hover/scroll micro-interactions
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build

```bash
npm run build      # type-checks, then builds to /dist
npm run preview    # serve the production build locally
```

## Editing content

All resume-derived content — skills, projects, experience, achievements, education, contact links — lives in **`src/data/resume.ts`**. Update that file and every row/card on the site updates automatically.

A few fields (LinkedIn / GitHub / Portfolio / project GitHub links) are placeholders (`"#"`) because the source resume referenced these as embedded hyperlinks rather than literal visible URLs. Replace them in `resume.ts` with the real URLs before deploying.

The downloadable resume button points to `public/Ranit_Saha_Resume.pdf`. Replace that file if the resume changes.

## Layout

- `Hero.tsx` — full-bleed banner with title, tags, "View Projects" / "More Info" actions
- `Row.tsx` — generic horizontal-scroll row with hover-revealed arrow controls, reused for every carousel
- `Cards.tsx` — skill, coding-profile, achievement, and project card variants
- `ProjectModal.tsx` — expanded "more info" view for a project, opened by clicking a project card
- `SkillsSection.tsx`, `ExperienceSection.tsx`, `ProjectsSection.tsx`, `EducationSection.tsx`, `ContactSection.tsx` — page sections composed in `App.tsx`

## Deploying to Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects the Vite framework preset — no configuration needed:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**.

Alternatively, from the CLI:

```bash
npm install -g vercel
vercel
```

## Accessibility notes

- `prefers-reduced-motion` is respected globally (see `src/index.css`).
- Row scroll arrows, nav, and modal are keyboard/focus-visible accessible.
- Semantic headings and descriptive `aria-label`s throughout.
