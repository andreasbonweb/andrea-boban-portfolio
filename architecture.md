# Architecture

## Build Shape

Content-led site

## Stack Decision

- Vite (build tool)
- React (UI library)
- Plain CSS (no Tailwind)
- No backend, database, auth, payments, or localStorage

## Structure Overview

Route-based site with a sticky top navigation. Pages/sections:

1. Home (overview)
   - Hero — name, tagline, quick intro
   - About / Quick Background
   - Works highlights (links to category pages)
   - Experience Timeline
   - Achievements
   - Rates & Availability
   - Contact — clickable links to socials/apps, no form submission
   - Footer

2. Category “second pages” (separate URLs)
   - Singing (/singing)
   - Writing (/writing)
   - Graphic Design (/design)
   - Others (/others)
   - Each category page shows the Works Gallery filtered to that category

## Component Map

- `App` — root, sets up routes and renders page shells
- `Navbar` — sticky top bar with route links + "Contact" / "Hire Me" CTA
- `Hero` — full-viewport intro (used on Home)
- `About` — bio text (used on Home)
- `WorksHighlights` — compact gallery shown on Home with links to category pages
- `WorksGallery` — gallery that renders a filtered list for the active category
  - `WorkCard` — individual work item (thumbnail, title, optional description)
- `Timeline` — vertical timeline of experience entries (used on Home)
- `Achievements` — list/grid of achievement cards (used on Home)
- `Rates` — pricing and availability info (used on Home and optionally category pages)
- `Contact` — clickable social/app links
- `Footer` — copyright, optional secondary links
- Pages
  - `HomePage`
  - `CategoryPage` (takes a category key from the route)

## Data / State Model

- All content is static (hardcoded JS data objects or imported JSON)
- Active category key for WorksGallery (string: "singing" | "design" | "writing" | "others")
- No persisted state, no API calls

## Storage Logic

None — static site, no localStorage, no backend

## User Flow

Visitor lands on Home → reads overview and clicks a category “second page” → browses filtered works for that category → reaches Contact (same links) and clicks social/app link to message or hire

## File Expectations

```
index.html
src/
  main.jsx
  App.jsx
  App.css
  routes/
    routes.jsx
  pages/
    HomePage.jsx
    CategoryPage.jsx
  components/
    Navbar.jsx
    Navbar.css
    Hero.jsx
    Hero.css
    About.jsx
    About.css
    WorksHighlights.jsx
    WorksHighlights.css
    WorksGallery.jsx
    WorksGallery.css
    WorkCard.jsx
    WorkCard.css
    Timeline.jsx
    Timeline.css
    Achievements.jsx
    Achievements.css
    Rates.jsx
    Rates.css
    Contact.jsx
    Contact.css
    Footer.jsx
    Footer.css
  data/
    works.js
    experience.js
    achievements.js
```

## Constraints

- Must be deployable as static files on Vercel
- Because category pages are separate client routes, Vercel must serve `index.html` for unknown routes (SPA fallback) so refresh works
- No form submission (honest static contact links)
- All images are local or public CDN URLs (no file upload)
- Responsive: mobile-first, works on phone and desktop

## Technical Non-Goals

- No blog
- No booking/scheduling system
- No payment processing
- No login/accounts
- No database or backend
- No CMS
- No live chat
- No localStorage
- No animations beyond CSS transitions

## Verification Notes

- All sections visible on mobile and desktop
- Navbar route links open the correct category pages
- Works Gallery content is correct for each category page
- Contact links open correct apps/sites
- Lighthouse or manual check: layout not broken at any common viewport width
