# Work Card 04 — Hero Section

## Goal

Build the full-viewport hero section with name, tagline, quick intro, and primary CTA button.

## Inputs

- `design.md` — hero/first-screen layout, color rules, typography, CTA style, mobile rules
- `project-brief.md` — project identity

## Files likely touched

- `src/components/Hero.jsx`
- `src/components/Hero.css`
- `src/App.jsx` (add Hero section with id="hero")

## Instructions for the coding agent

1. Create a `Hero` component that takes up the full viewport height (`min-height: 100vh`).
2. Content: name (Andrea Boban), a tagline (e.g. "Singer & Graphic Designer"), a short intro sentence, and a CTA button ("Hire Me" or "Get in Touch").
3. CTA button links to the Contact section (`#contact`).
4. Use theme CSS variables for colors. Hero should have a bold visual treatment — cherry red or dark background with gold text/highlights.
5. Optional: subtle leopard-print pattern overlay as a decorative accent (CSS background pattern or pseudo-element).
6. Ensure hero content is centered vertically and horizontally.
7. On mobile, text and CTA fit without overflow and are still readable.

## What not to do

- Do not add images or avatars unless Andrea provides them
- Do not add animations beyond simple CSS transitions
- Do not add scroll-down indicators unless desired

## Done when

- Hero displays full viewport with name, tagline, intro, and CTA
- CTA button scrolls to Contact section
- Hero uses the bold/luxurious color scheme
- Looks good on mobile width

## Verification steps

- [x] Hero is full viewport height
- [x] Name and tagline are visible and styled
- [x] CTA button scrolls to #contact
- [x] Design check: hero follows design.md — bold/luxurious mood, cherry red or dark bg, gold accents, centered layout

## Localhost test before continuing

- Does the hero fill the screen on load?
- Is the CTA button visible and clickable? Does it scroll to the contact section?
- Resize to phone width — is text readable without overflow?

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If the hero does not fill the viewport or the CTA is broken, fix before continuing.

## Status

Completed