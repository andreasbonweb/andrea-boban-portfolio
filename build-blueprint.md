# Build Blueprint

## Source Files

- `project-brief.md` — identity, scope, success target
- `architecture.md` — stack, components, structure
- `design.md` — color, layout, style rules

## Project Identity

Andrea Boban — Singing & Graphic Design Portfolio

## Build Shape

Content-led site

## Version-One Promise

A single-page scrolling portfolio with sticky navbar, light/dark mode toggle, and sections: Hero, About, Works Gallery (tabbed: Singing, Design, Writing, Others), Experience Timeline, Achievements, Rates & Availability, Contact (social/app links), Footer. Responsive on mobile. Deployed as static site on Vercel.

## Scope Lock

### Now

- Single-page scroll layout
- Sticky navbar with smooth-scroll links, mode toggle, and CTA button
- Sections: Hero, About, Works Gallery (tabbed), Timeline, Achievements, Rates, Contact, Footer
- Light and dark mode with toggle
- Bold/luxurious palette: cherry red, gold, black, chocolate brown, leopard print accents
- Clickable social/app contact links (no form submission)
- Responsive mobile design
- Static Vite + React site, plain CSS
- Deployed to Vercel

### Later

- Separate portfolio view per work type for sharing
- Testimonials or past client logos

### Never

- Blog, booking system, payments, login/accounts, database, backend, CMS, live chat, multi-user, file uploads

## Architecture Summary

- Vite + React + plain CSS
- 8 components: Navbar, Hero, About, WorksGallery (with CategoryTabs + WorkCard), Timeline, Achievements, Rates, Contact, Footer
- Single-page vertical scroll, sticky nav
- All content static (hardcoded data objects)
- Tab state managed in React (useState)
- Dark/light mode toggle with CSS custom properties

## Data / State / Storage Rules

- All portfolio, experience, and achievement data is hardcoded in `src/data/*.js` files
- Active tab state: React useState in WorksGallery
- Dark/light mode: React state in App, toggled via CSS class on root element, stored in useState (no persistence needed for v1)
- No localStorage, no API, no backend

## Design Direction Summary

**Inspiration:** Apple-style minimal layout (clean, spacious, centered)

**Borrow:** Layout structure, spacing rhythm, visual hierarchy, card minimalism

**Do not copy:** Apple branding, logos, product images, or specific page layouts

**Original palette:**
- Cherry red (`#C41E24`) — primary
- Gold (`#C9A13B` / `#D4AF37`) — accent
- Black (`#0D0D0D` / `#1A1A1A`) — dark bg
- Chocolate brown (`#3E2723`) — dark variant bg
- Cream/off-white (`#FAF8F5`) — light bg
- Leopard print — subtle accent pattern
- Dark mode and light mode toggle

**Visual mood:** Bold, luxurious, confident, professional, high-end

## Implementation Rules

- Follow the current work card only — do not jump ahead
- One component per file with its own CSS module or scoped stylesheet
- Use CSS custom properties for all theme colors (light and dark)
- Mobile-first: build for phone width first, then add desktop breakpoints
- No external CSS libraries or packages beyond Vite + React
- All images use placeholder URLs or local assets — no uploaded files until Andrea provides them
- Contact links use `href="https://..."` or `mailto:` — no form submission
- Update `build-status.md` after each work card completion

## File and Folder Expectations

```
index.html
src/
  main.jsx
  App.jsx
  App.css
  components/
    Navbar.jsx + Navbar.css
    Hero.jsx + Hero.css
    About.jsx + About.css
    WorksGallery.jsx + WorksGallery.css
    CategoryTabs.jsx + CategoryTabs.css
    WorkCard.jsx + WorkCard.css
    Timeline.jsx + Timeline.css
    Achievements.jsx + Achievements.css
    Rates.jsx + Rates.css
    Contact.jsx + Contact.css
    Footer.jsx + Footer.css
  data/
    works.js
    experience.js
    achievements.js
```

## Work Card Plan

1. **00 — Setup Gate** (completed)
2. **01 — Project scaffold** — `npm create vite`, install, folder structure, placeholder App
3. **02 — Theme system + CSS variables** — light/dark CSS custom properties, root class toggle
4. **03 — Navbar** — sticky nav, smooth-scroll links, mode toggle, CTA button
5. **04 — Hero section** — full-viewport intro with name, tagline, CTA
6. **05 — About section** — bio text, layout
7. **06 — Works Gallery + Tabs** — WorksGallery, CategoryTabs, WorkCard with data
8. **07 — Experience Timeline** — vertical timeline component with data
9. **08 — Achievements** — achievement cards with data
10. **09 — Rates section** — pricing and availability layout
11. **10 — Contact + Footer** — social/app links, footer
12. **11 — Responsive polish** — mobile testing, breakpoints, hamburger nav
13. **12 — Final proof + deploy** — Vercel deploy, verify all sections

## Review Mirror

Each work card is reviewed against:
- Does it match the design direction?
- Is it responsive at phone width?
- Are there no fake claims, logos, or lorem ipsum?
- Does it follow the scope lock (no backend, auth, payments)?
- Does `build-status.md` reflect progress?

## Proof Ladder

1. Local dev server shows all sections
2. Navbar links scroll to correct sections
3. Works tabs switch content
4. Light/dark toggle works
5. Responsive on phone-sized viewport
6. Deployed on Vercel, URL works
7. Trainer or peer confirms all requirements met

## 60-Second Explanation Template

"I built a single-page portfolio for my singing and graphic design work. It has a hero, about me, my works with categories, experience timeline, achievements, rates, and contact links. It uses a bold cherry-red, gold, and black theme with dark and light modes. Built with Vite + React, deployed on Vercel."

## Guardrails for the Coding Agent

- Read `build-status.md`, `build-blueprint.md`, and the current work card before editing
- Implement only the current work card
- Do not jump ahead
- Stop after verification steps
- Update `build-status.md` after each work card
- Do not add backend, auth, database, API unless the blueprint explicitly allows it
- Do not add secrets or keys to code
- Do not invent claims, testimonials, logos, or real numbers
- Apply content-led site guardrails: one page, factual content, one primary action, responsive, no fake data
- If a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping