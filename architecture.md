# Architecture

## Build Shape

Content-led site

## Stack Decision

- Vite (build tool)
- React (UI library)
- Plain CSS (no Tailwind)
- No backend, database, auth, payments, or localStorage

## Structure Overview

Single-page scroll layout with sticky top navigation. Sections:

1. Hero — name, tagline, quick intro
2. About / Quick Background
3. Works Gallery — tabbed view with categories: Singing, Design, Writing, Others
4. Experience Timeline
5. Achievements
6. Rates & Availability
7. Contact — clickable links to socials/apps, no form submission
8. Footer

## Component Map

- `App` — root, renders all sections
- `Navbar` — sticky top bar with smooth-scroll links + "Contact" / "Hire Me" button
- `Hero` — full-viewport intro
- `About` — bio text
- `WorksGallery` — section wrapper
  - `CategoryTabs` — tab buttons (Singing / Design / Writing / Others)
  - `WorkCard` — individual work item (thumbnail, title, optional description)
- `Timeline` — vertical timeline of experience entries
- `Achievements` — list/grid of achievement cards
- `Rates` — pricing and availability info
- `Contact` — clickable social/app links
- `Footer` — copyright, optional secondary links

## Data / State Model

- All content is static (hardcoded JS data objects or imported JSON)
- Active tab state for WorksGallery (string: "singing" | "design" | "writing" | "others")
- No persisted state, no API calls

## Storage Logic

None — static site, no localStorage, no backend

## User Flow

Visitor lands → sees Hero → scrolls or clicks nav → reads sections → reaches Contact → clicks social/app link to message or hire

## File Expectations

```
index.html
src/
  main.jsx
  App.jsx
  App.css
  components/
    Navbar.jsx
    Navbar.css
    Hero.jsx
    Hero.css
    About.jsx
    About.css
    WorksGallery.jsx
    WorksGallery.css
    CategoryTabs.jsx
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
- Navbar links scroll to correct sections
- Works category tabs switch content correctly
- Contact links open correct apps/sites
- Lighthouse or manual check: layout not broken at any common viewport width