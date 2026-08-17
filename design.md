# Design Direction

## Design Inspiration URL

Fallback: Apple-like premium minimal layout with bold, luxurious color palette

## What We Borrow

- Layout: Apple-style — clean, spacious sections with generous whitespace and clear visual hierarchy
- Spacing: Lots of vertical padding between sections, centered content with max-width container
- Color mood: Bold and luxurious — cherry red, black, chocolate brown, gold accents, leopard print accents
- Typography feel: Clean and confident — sans-serif, weight contrast (bold headings, light body)
- Card/button style: Minimal cards with subtle borders/shadows, gold-bordered buttons or filled cherry-red CTAs
- Mobile feel: Stack everything vertically, full-width touch-friendly targets

## What We Do Not Copy

- Brand/logo: No Apple logos, brand marks, or trademarked symbols
- Content/copy: All personal content is Andrea's own
- Testimonials/stats: None — no fake claims
- Photos/private identity: Andrea provides own photos and work samples
- Exact layout: Layout inspiration only; not a pixel-for-pixel clone

## Visual Mood

Bold, luxurious, confident, professional, high-end

## Layout Rules

- Single-page vertical scroll with sticky navbar
- Hero: full-viewport first screen with name, tagline, and primary CTA (Contact / Hire Me)
- Sections: consistent left/right padding, max-width ~1100px, centered
- Works Gallery: light/dark themed tab bar, grid of work cards
- Timeline: vertical alternating or single-column timeline
- Cards: rounded corners (~8-12px), subtle shadow in light mode, subtle border in dark mode
- Primary CTA: cherry-red filled button or gold-outlined button, visible in hero and nav
- Section rhythm: alternating dark and light section backgrounds

## Color / Contrast Rules

- Cherry red: `#C41E24` or similar bold red (primary)
- Gold: `#C9A13B` or `#D4AF37` (accent)
- Black: `#0D0D0D` or `#1A1A1A` (dark backgrounds)
- Chocolate brown: `#3E2723` or similar (dark variant backgrounds)
- Light mode bg: `#FAF8F5` or cream-white
- Light mode text: `#1A1A1A`
- Dark mode text: `#F5F0EB` or light cream
- Leopard print: used sparingly as subtle pattern overlay on one section or as divider accent — not main background
- All text must pass WCAG AA contrast against its background

## Typography Feel

Clean sans-serif (Inter or Poppins or system font stack). Bold weights for headings, regular for body. Uppercase or letter-spaced for section titles if desired.

## Component Style

- Buttons: Rounded, filled cherry-red or gold-outlined. Hover: slight lift or darker shade. ~44px min height for touch.
- Cards: Clean rounded corners, subtle shadow (light mode) or subtle border (dark mode), optional gold accent line at top
- Tabs: Underline or chip style, active tab uses cherry-red underline or fill
- Timeline: Vertical line in cherry-red or gold, dots/nodes at each entry
- Navbar: Sticky, semi-transparent or solid background matching current section, logo/name left, nav links center, mode toggle + CTA button right

## Mobile Rules

- Stacks everything vertically (no side-by-side on phone)
- Navbar collapses to hamburger menu
- Cards go full-width
- Timeline stays single-column
- Tabs become horizontal scrollable chips or dropdown
- Touch targets at least 44x44px
- Hero text and CTA fit without overflow on small screens

## Accessibility Basics

- High contrast text on all backgrounds
- Visible focus outlines on interactive elements
- Buttons and links have clear labels
- Mode toggle has aria-label
- Semantic HTML (nav, section, h1-h2 hierarchy)
- Skip-to-content link if budget allows

## Anti-Slop Rules

- No fake logos
- No fake testimonials
- No fake stats
- No lorem ipsum in final proof
- No random gradient blobs
- One clear primary action (Contact / Hire Me)
- Readable on phone width
- Leopard print used as subtle accent only, not overwhelming

## Design Verification Checklist

- [ ] The first screen matches the intended bold/luxurious mood
- [ ] The layout supports the user goal (impress + easy contact)
- [ ] Mobile width is readable
- [ ] Nothing clones another brand
- [ ] The build avoids fake claims and generic AI decoration
- [ ] Dark and light mode both readable
- [ ] Mode toggle works and preferences persist or default to system preference