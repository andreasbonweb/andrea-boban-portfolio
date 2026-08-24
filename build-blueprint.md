# Build Blueprint

## Source Files

- `project-brief.md` — identity, scope, success target
- `architecture.md` — stack, components, route structure
- `design.md` — white premium minimal rules + anti-slop

## Project Identity

- Andrea Boban — Singing & Graphic Design Portfolio

## Build Shape

- Content-led site

## Version-One Promise

- A portfolio with a sticky minimal navbar and two kinds of views:
  - Home (`/`) shows a premium overview (hero + quick bio + works highlights) and the shared sections (timeline, achievements, rates/availability, contact links, footer).
  - Category “second pages” with separate URLs (`/singing`, `/writing`, `/design`, `/others`) show the works gallery filtered to that category, while keeping the same overall premium styling and shared contact.
- No backend, no auth/login, no payments, no database.
- Contact is honest static links only (no form submission).
- Responsive and accessible (mobile-first).

## Scope Lock

### Now

- Route-based navigation (Home + 4 category pages with distinct URLs)
- Works data is static (hardcoded JS objects in `src/data/*.js`)
- Home page shows works highlights linking to category pages
- Category page renders the same gallery UI filtered by route category key
- Responsive layout + typography/card system consistent across all pages
- Navbar + footer present everywhere
- Contact section uses clickable social/app links only

### Later

- Additional categories or more detailed per-category content blocks

### Never

- Blog/articles system
- Booking/scheduling system
- Payment processing
- User login/accounts
- Database or backend server
- CMS for editing without code
- Live chat
- File upload and user-generated content
- Any fake testimonials/stats/logos/claims

## Architecture Summary

- Vite + React + plain CSS
- Route-based pages:
  - `HomePage` (overview + shared sections)
  - `CategoryPage` (filtered works gallery by route category key)
- Components:
  - `Navbar` (sticky route links)
  - `Hero`, `About`
  - `WorksHighlights` (Home)
  - `WorksGallery` + `WorkCard` (Category pages)
  - `Timeline`, `Achievements`, `Rates`, `Contact`, `Footer`
- State/data:
  - Static data from `src/data/*.js`
  - Active category derived from route params (no persisted state)
- Storage:
  - None (no localStorage)

## Data / State / Storage Rules

- Works/experience/achievements are defined as plain JS arrays/objects in `src/data/*`.
- Category filtering is derived from the route category key (e.g., `singing`, `writing`, `design`, `others`).
- No localStorage, no API calls, no persisted state.

## Design Direction Summary

### Borrow

- Spacing-first rhythm with calm whitespace
- Clear typographic hierarchy
- Premium-looking cards for work items
- Minimal, obvious navigation

### Must Not Copy

- No brand/logo/product identity copying
- No cloning exact UI text/layout
- No fake claims/testimonials/stats

### Visual Mood

- Apple-like premium minimal on mostly-white surfaces with a premium + bold tone.

## Implementation Rules

- Implement only the current Work Card.
- Mobile-first: build for small screens first, then add desktop breakpoints.
- Use CSS custom properties for core colors and spacing tokens.
- Keep interaction simple:
  - Navbar routes switch pages
  - Category pages show filtered works
  - Contact uses honest links only
- Use one clear primary CTA per page (primary action is “Contact/Hire Me” links).
- Do not introduce any backend/auth/payment packages unless a later blueprint explicitly allows it.
- All images:
  - Use existing/local assets or safe placeholder/public URLs.

## File and Folder Expectations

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

## Work Card Plan

1. `00 — Setup Gate` (already completed)
2. Project scaffold + baseline app shell
3. Theme tokens (white premium minimal)
4. Navbar (Home + 4 category routes)
5. Home page (hero/about/highlights + shared sections)
6. WorksGallery + WorkCard (filtered by category)
7. CategoryPage (route-driven filtering for `/singing`, `/writing`, `/design`, `/others`)
8. Timeline
9. Achievements
10. Rates & availability
11. Contact + Footer
12. Responsive polish + accessibility verification
13. Final proof + deploy verification

## Review Mirror

Each Work Card should be checked against:

- Matches the design rules in `design.md`
- Route behavior correct (Home vs each category page)
- Works content is real/static (no lorem ipsum in final proof)
- No fake claims/logos/testimonials
- No backend/auth/database/API
- Mobile layout intact

## Proof Ladder

1. Local dev: Home renders all shared sections
2. Local dev: category routes render filtered work cards
3. Navbar routes work on mobile and desktop
4. Contact links are clickable and correct
5. Visual check: typography/card spacing consistent and readable on phone widths
6. Deployed: refresh on `/singing` (and other category routes) does not 404
7. Manual proof: trainer confirms requirements met

## 60-Second Explanation Template

"This build is a Vite + React portfolio with a premium white minimal design. Home provides an overview and highlights, while separate category pages at `/singing`, `/writing`, `/design`, and `/others` show the works filtered by type. All content is static (no backend), and contact is done through honest clickable links."

## Guardrails for the Coding Agent

- Read `build-status.md`, `build-blueprint.md`, and the current work card before editing.
- Implement only the current work card.
- Do not jump ahead.
- Stop after the verification steps for that work card.
- Update `build-status.md` after each work card completion.
- Do not add backend/auth/database/API unless the blueprint explicitly allows it.
- Do not add secrets/keys to code.
- Do not invent claims, testimonials, logos, or real numbers.
- Apply the content-led site constraints (no fake data in final proof).
