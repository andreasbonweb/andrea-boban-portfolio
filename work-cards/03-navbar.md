# Work Card 03 — Navbar

## Goal

Build the sticky top navbar with smooth-scroll links to each section, a light/dark mode toggle button, and a primary CTA (Contact / Hire Me) button.

## Inputs

- `design.md` — layout rules, component style, mobile rules, color rules
- `work-cards/02-theme-system.md` — CSS variables available

## Files likely touched

- `src/components/Navbar.jsx`
- `src/components/Navbar.css`
- `src/App.jsx` (import Navbar, pass theme toggle handler)

## Instructions for the coding agent

1. Create a sticky `Navbar` component that renders at the top of the page.
2. Navbar content (left to right): site/name logo, nav links (About, Works, Experience, Achievements, Rates, Contact), mode toggle button (sun/moon icon or text), CTA button ("Hire Me").
3. Nav links use `href="#section-id"` for smooth-scroll behavior. Add `scroll-behavior: smooth` to CSS.
4. Theme toggle button calls the `onToggleTheme` prop passed from App. Show a moon icon in light mode and sun icon in dark mode (use simple emoji or text if no icon library).
5. Style the navbar using CSS variables from the theme system.
6. On mobile, collapse nav links into a hamburger menu (simple toggle with CSS).
7. Navbar background should be semi-transparent or solid matching current theme.

## What not to do

- Do not use any icon library — use emoji or SVG inline if needed
- Do not add scroll-spy or active link highlighting yet
- Do not implement other sections yet

## Done when

- Navbar is sticky at the top
- Clicking a nav link scrolls smoothly to the correct section (sections can be empty placeholders with matching IDs)
- Theme toggle switches between light and dark mode
- Mobile hamburger menu works
- CTA button is visible and styled

## Verification steps

- [x] Navbar is sticky on scroll
- [x] Each nav link scrolls to its section
- [x] Theme toggle switches light/dark mode
- [x] Mobile hamburger menu opens/closes
- [x] CTA button is visible
- [x] Design check: navbar follows design.md — colors from CSS variables, clean and minimal

## Localhost test before continuing

- Click each nav link — does the page scroll to the right section?
- Click the theme toggle — do colors switch correctly?
- Resize to phone width — does the hamburger menu appear and work?

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If smooth scrolling does not work, or the navbar is not sticky, fix before continuing.

## Status

Completed