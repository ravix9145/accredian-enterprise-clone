# Accredian Enterprise — Full Stack Developer Assignment

A partial clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page, built for the Accredian Full Stack Developer Intern take-home assignment. The goal was to recreate the structure and design language of the reference site as an original Next.js implementation — not to copy its source code — and to ship a working lead-capture flow end to end.

## Overview

The app is a single-page enterprise marketing site: a hero, a live-looking stats strip, a problem/solution framing section, a feature grid, program tracks, a step-by-step engagement process, testimonials, an FAQ accordion, and a lead-capture form that posts to a real Next.js API route with server-side validation.

The visual direction is original: a deep navy + credential-gold palette with a serif display face and monospace "ledger" numerals for stats, meant to evoke the certification/analytics angle of enterprise upskilling rather than a generic SaaS template.

## Features

- Fully responsive landing page (320px through 1440px+), built mobile-first
- Sticky, accessible navbar with a working mobile menu and smooth-scroll anchor navigation
- Animated stats strip that counts up when scrolled into view
- Accessible FAQ accordion (keyboard-operable, `aria-expanded`/`aria-controls`)
- Lead-capture form with client-side validation, loading/success/error states, and a real API integration
- `POST /api/leads` API route with server-side validation, a honeypot field, and basic in-memory rate limiting
- Reusable, single-responsibility components — no monolithic page file
- Server Components by default; `"use client"` only on the interactive pieces (Navbar, Stats, FAQ, LeadForm)

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** (function components, hooks)
- **Tailwind CSS v4** (CSS-first theme via `@theme`, no separate config file needed)
- **lucide-react** for iconography
- **Next.js Route Handlers** for the API (`app/api/leads/route.js`)
- Deployment target: **Vercel**

No external database, CMS, or paid service is required — the API uses in-memory mock storage as the assignment allows.

## Project Structure

```
app/
  api/leads/route.js   # POST /api/leads — validation + mock storage
  layout.js            # Root layout, metadata
  page.js              # Composes all landing page sections
  globals.css          # Design tokens (Tailwind v4 @theme) + base styles

components/
  Navbar.jsx            # Sticky nav, mobile menu (client)
  Hero.jsx               # Hero + CSS-built "credential dashboard" visual
  Stats.jsx               # Count-up stats strip (client)
  Solutions.jsx           # Problem framing ("why generic training fails")
  Features.jsx             # 6-item feature grid
  Programs.jsx              # Program track cards
  Process.jsx                # 5-step engagement process
  Testimonials.jsx            # Pull-quote testimonials
  FAQ.jsx                      # Accessible accordion (client)
  CTA.jsx                       # Contact banner above the form
  LeadFormSection.jsx            # Section chrome around the form
  LeadForm.jsx                    # Form logic + states (client)
  Footer.jsx                       # Footer with nav/program/contact columns
  icons/SocialIcons.jsx             # Small original social glyphs

lib/
  content.js    # All page copy, written for this project
  validation.js # Shared client + server validation rules
```

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # ESLint
```

## API

### `POST /api/leads`

Validates and (mock) stores a lead. Fields: `name`, `email`, `phone`, `company` (all required), `teamSize`, `message` (both optional).

**Request**

```json
{
  "name": "Jordan Lee",
  "email": "jordan@company.com",
  "phone": "+1 415 555 0100",
  "company": "Acme Corp",
  "teamSize": "16-50",
  "message": "Looking for a Gen-AI track for our platform team."
}
```

**Success response — `201`**

```json
{
  "success": true,
  "message": "Lead submitted successfully. Our enterprise team will reach out within one business day."
}
```

**Validation error — `400`**

```json
{
  "success": false,
  "message": "Please fix the highlighted fields and try again.",
  "errors": { "email": "Enter a valid email address." }
}
```

Also handles malformed JSON bodies (`400`) and basic rate limiting (`429` after 5 requests/minute from the same IP).

### `GET /api/leads`

Returns the current in-memory mock store (`{ success, count, leads }`). This is a dev/demo convenience — it isn't linked from the UI and would be removed or protected before any real deployment.

## Responsive Design

Built mobile-first with Tailwind breakpoints (`sm`, `md`, `lg`) and checked conceptually at 320 / 375 / 425 / 768 / 1024 / 1440px:

- Navbar collapses to a full-width mobile menu below `md`
- Grids (features, programs, testimonials, footer columns) go from 1 → 2 → 3/4 columns as width increases
- The hero's two-column layout stacks to a single column on mobile
- All decorative elements (blurs, ledger backdrop) sit inside `overflow-hidden` containers so they can't cause horizontal scroll
- The lead form fields stack to one column below `sm`

## AI Usage

AI tools (Claude) were used as a development assistant throughout this build: initial project scaffolding, component architecture suggestions, generating the first pass of UI implementation, debugging (e.g. tracking down a `lucide-react` version mismatch where several brand icons no longer exist in the installed release), responsive design suggestions, code review, accessibility touches (focus rings, `aria-*` attributes, honeypot field), and the API route implementation.

Everything generated was reviewed and adjusted rather than accepted as-is: the design direction (palette, type pairing, the "credential ledger" motif) was deliberately steered away from generic AI-template defaults, all page copy was written from scratch rather than copied from the reference site, real Accredian icon imports were swapped out after a build failure surfaced they didn't exist in the installed package version, and the build/lint were run and fixed to a clean pass rather than left unchecked.

## Approach Taken

1. **Analysis** — Reviewed the reference site's public content and known positioning (enterprise upskilling, IIT/IIM co-certification, skill-gap discovery, dashboards, program management) to identify the sections a faithful "partial clone" needed, without inspecting or copying its source.
2. **Architecture** — Split the page into single-purpose components under `components/`, with shared copy and validation logic centralized in `lib/`.
3. **Design system** — Set up a token-based palette/typography system in `globals.css` using Tailwind v4's `@theme`, intentionally avoiding the generic cream-and-serif or near-black-and-neon looks in favor of a navy/gold "credentialing" identity.
4. **Build-out** — Implemented each section, then the lead form and API route together as a matched client/server validation pair.
5. **Testing** — Ran `npm run build` and `npm run lint` to a clean pass, and smoke-tested the API route with valid, invalid, malformed, and rate-limit-triggering requests via `curl`.
6. **Deployment prep** — Confirmed no secrets/env vars are required, verified `.gitignore` excludes `node_modules`/`.next`/`.env*`, and left this README with real (not fabricated) run/deploy instructions.

## Improvements With More Time

- Wire the API to a real database (Postgres via Vercel Postgres/Neon, or a lightweight service like Supabase) instead of in-memory storage
- Add a transactional email notification on lead submission
- CMS integration (e.g. Sanity/Contentful) so program/testimonial copy is editable without a redeploy
- Automated tests (component tests with Vitest/RTL, an API route test, and basic E2E with Playwright)
- A proper analytics integration (e.g. Vercel Analytics or PostHog) to see which sections actually drive form submissions
- A full accessibility audit beyond the manual focus/ARIA pass done here
- Real photography/illustration in the hero instead of the CSS-built dashboard card

## Deployment

**Live:** https://accredian-enterprise-clone-bay.vercel.app

Deployed directly to Vercel (production target, framework auto-detected as Next.js). This project has no required environment variables.

To deploy your own copy from GitHub instead:

1. Push the repository to GitHub (see commands below).
2. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
3. Framework preset: **Next.js** (auto-detected). Leave build/output settings at their defaults (`next build`).
4. Click **Deploy**.

---

*This is an independent recreation built for an application assignment and is not affiliated with or endorsed by Accredian.*
