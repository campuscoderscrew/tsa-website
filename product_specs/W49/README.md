# W49 — Sprint Overview

**Week of:** 2026-11-30 (through 2026-12-06)
**Scope:** Static front end only — Vite + React + Tailwind v4, deployed to GitHub Pages under `/tsa-website/`. No backend.
**Developers:** 3 developers plus the leads, about 8 developer-hours in total
**Created:** 2026-11-30

---

## Read this first

W49 adds **one new spec** (W49.1.1). Every other spec this week is a
**carried** spec that keeps its old ID and branch name. Each carried spec now
ends with a **W49 addendum**. Read the addendum before anything else, because
`main` has moved since the spec was written.

This is the last full sprint before finals, so it is deliberately small. Each
developer's load sits at the bottom of their stated availability. The goals:

1. **Get `main` clean.** Lint has failed on `main` since W38 (8 errors), and
   the logo, favicon and link-preview image are broken. Both get fixed this
   week, and a new PR check stops lint errors coming back.
2. **Ship the Join flow.** `/join` has been "nearly done" since W46 but has
   never reached GitHub.
3. **Land the accessibility foundation** (W42.5.1), so every page has a skip
   link and moves focus correctly when the route changes.

---

## Where W42–W47 left us (checked 2026-11-30)

**Merged to `main`:**

| Spec | PR | Notes |
| --- | --- | --- |
| W38.4.2 Gallery captions | #12 | |
| W42.1.1 Events page | #13 | |
| W42.1.2 Events archive | #14 | |
| W38.5 Logo and favicons | #15 | |
| W42.1.3 Month calendar | #16 | |
| W41.5.1 Compress event videos | #17 | |
| W41.5.2 Crawlable routes and sitemap | #18 | Merged 2026-11-30 |

**Still open on `main`:**

- `npm run lint` fails with **8 errors**:
  - 7 × `react-hooks/rules-of-hooks`: `useTransform` is called inside a callback in `src/components/events/UpcomingEvents.tsx` (lines 281–302)
  - 1 × `react-refresh/only-export-components` in `src/components/transitions/GalleryTransitionProvider.tsx` (line 281)
- **The logo, favicon and link-preview image are broken site-wide.** W38.5
  moved the assets back to the `public/` root in its last commit, but the code
  still points at `branding/…`. That breaks the hero logo, the footer logo (on
  every page), the favicon and `og:image`. See [W49.1.1](./W49.1.1.md).
- **The W38.2.2 ornaments are still not on `main`.** PR #7 merged into
  `w38-2-1-thai-ornaments`, not `main`. Today `LaiThaiDivider` is only used on
  the Events page. The original commit (`7bf554b`) cherry-picks onto `main` with
  **one conflict**, in `UpcomingEvents.tsx`.
- **There's no `/join` route** and no `w42-4-*` branch on GitHub.
- **The About section still shows "Placeholder text…"** (W42.3.1). This is
  waiting on the club and isn't scheduled this week.
- **Most spec Status fields are stale.** Merged specs still say `TODO` or
  `In Progress`. The lead fixes them this week (see Lead tasks).

---

## What we are building this week

| Developer | Specs, in order | Est. | Summary |
| --- | --- | --- | --- |
| **Everton W.** (`hambalon`) | [W41.3.1](../W41/W41.3.1.md) → [W41.2.3](../W41/W41.2.3.md) → *(stretch)* [W38.2.2](../W38/W38.2.2.md) | 3h | Make lint pass, gate PRs in CI, then finally get the ornaments onto `main` |
| **Luis C.** (`lc-newb`) | [W42.4.1](../W42/W42.4.1.md) → [W42.4.2](../W42/W42.4.2.md) → *(stretch)* [W42.4.3](../W42/W42.4.3.md) | 3h | Push the `/join` page, then add the interest sign-up and FAQ |
| **Alan W.** (`alanw10`) | [W42.5.1](../W42/W42.5.1.md) → *(when unblocked)* [W41.5.3](../W41/W41.5.3.md) | 2h | Skip link, landmarks and route focus, then a Lighthouse budget on PRs |
| **Brennen L.** | [W49.1.1](./W49.1.1.md) | 30m | Hotfix the broken logo, favicon and `og:image` paths. Land it **first**. |

### Lead tasks (no spec)

| Owner | Task | Est. |
| --- | --- | --- |
| Brennen | Lead the W49 meeting. Review and merge PRs, and **check that each PR's base branch is `main`**. | 10m + reviews |
| Diya | Send TSA **one** combined message (see [Waiting on the club](#waiting-on-the-club)) **on Monday** | 30m |
| Diya | Set **Status** to `Completed` in the spec file of every spec in the "Merged to `main`" table above, plus the W38 specs merged before W41 (W38.1.1–1.3, 2.1, 4.1, 5). One commit, straight after this README merges. | 20m |
| Diya | Mid-week check-in with Alan and Luis | 10m |

---

## Dependency graph

```
START HERE
│
├── W49.1.1 (Brennen, 30m) ── land first: touches HomePage.tsx, which Luis and Alan also edit
│
├── W41.3.1 ──► W41.2.3 ──► W38.2.2 (stretch)            Everton
│                  │
│                  └──────────► W41.5.3                   Alan (second spec)
│
├── W42.5.1 ─────────────────────────────────────────►   Alan (first spec)
│
└── W42.4.1 ──┬──► W42.4.2                                Luis
              └──► W42.4.3 (stretch)
```

**Available on day 1:** W49.1.1, W41.3.1, W42.4.1, W42.5.1

- **W41.5.3 is `Blocked` until W41.2.3 merges.** It needs a lint-clean `main`
  and the CI conventions that W41.2.3 sets up. If W41.2.3 hasn't merged by
  Thursday, Alan stops after W42.5.1. That's a full week at his availability.
- **W38.2.2 comes after W41.3.1** because both edit `UpcomingEvents.tsx`. The
  cherry-pick conflict is in the same block that W41.3.1 rewrites. Resolving it
  on top of the fixed code is easier than the other way round.

---

## Shared files — coordinate before you push

| File | Owner this week | Also touched by | What the other spec may change |
| --- | --- | --- | --- |
| `src/App.tsx` | **Alan** (W42.5.1) | W42.4.1 (Luis) | One `<Route path="/join">` line |
| `scripts/route-pages.mjs` | **Luis** (W42.4.1) | — | Add `join` to the `routes` list |
| `index.html` | **Brennen** (W49.1.1) | — | — |
| `src/components/footer/Footer.tsx` | **Brennen** (W49.1.1) | — | The logo `src` only |
| `src/pages/HomePage.tsx` | **Luis** (`menuItems`, W42.4.1) | W49.1.1 (Brennen), W42.5.1 (Alan) | The `logoUrl` prop only (Brennen); the `<main>` wrapper and page title only (Alan) |
| `src/components/events/UpcomingEvents.tsx` | **Everton** | — | — |
| `src/index.css` | **Alan** | anyone needing a token | Nothing. Ask Alan to add the token. |
| `package.json` | **Everton** (W41.2.3) | W41.5.3 (Alan) | One devDependency (`@lhci/cli`), after W41.2.3 merges |
| `.github/workflows/` | **Everton** (`ci.yml`) | W41.5.3 (Alan) | A new `lighthouse.yml`. Don't edit `ci.yml` or `deploy.yml`. |
| `README.md` (repo root) | **Everton** (W41.2.3) | W41.5.3 (Alan) | Two sentences under the CI paragraph, after W41.2.3 merges |

**Merge order for `HomePage.tsx`:** W49.1.1 → W42.5.1 → W42.4.1. Pull `main`
before you open your PR.

---

## Waiting on the club

Diya sends these as **one message on Monday** to Alison Wang
(awang527@terpmail.umd.edu), cc `umdtsa@gmail.com`:

| Spec | Question |
| --- | --- |
| W42.4.1 | When and where are GBMs? Are there dues? What's the one next step for a new member? |
| W42.4.2 | Do you already have an interest Google Form? Which club account should own the submissions? |
| W42.4.3 | What are the 4–6 questions new members ask most? |
| W42.3.1 | Can you approve (or edit) the About section copy? *(Not scheduled this week, but ask now so it's ready for the next sprint.)* |

Working agreement #8 from W42 still applies: **never publish what the club
hasn't confirmed.** Ship the honest fallback and mark the gap with
`// TODO: awaiting club`.

---

## Working agreements

The same as W42:

1. Status in the spec file is the source of truth. Set it to `In Progress` in
   your first commit.
2. Brand colors come from tokens. A raw brand hex in a component is a review
   blocker. The only exception is `src/lib/brandColors.ts`.
3. One branch per spec, using the branch name in the spec. One PR per spec,
   titled `W__.x.y — <short title>`, with the spec linked.
4. **Check the PR's base branch is `main` before merging.** This is how W38.2.2
   got lost.
5. Stay inside your spec's **Files You'll Touch**. If something else is broken,
   add it to `features_TODO.md`.
6. Screenshots at 375px, 768px and 1440px for anything visual.
7. `npm run build` must pass. `npm run lint` must pass **once W41.2.3 merges**.
   Until then, don't add any *new* lint errors.
8. Never publish what the club hasn't confirmed.

## Running the project

```bash
npm install
npm run dev              # Vite dev server
npm run build            # tsc + vite build + 404.html copy + crawlable routes
npm run lint             # 8 known errors until W41.3.1 + W41.2.3 merge
npm run preview          # test new routes here (hard-refresh /tsa-website/join)
```

Merging to `main` deploys automatically (`.github/workflows/deploy.yml`).
Check the live site after your PR merges.
