# Work Card 10 — Contact & Footer

## Goal

Build the Contact section with clickable social/app links, and the Footer.

## Inputs

- `architecture.md` — component map for Contact and Footer
- `design.md` — component style (buttons, links), color rules, mobile rules

## Files likely touched

- `src/components/Contact.jsx`
- `src/components/Contact.css`
- `src/components/Footer.jsx`
- `src/components/Footer.css`
- `src/App.jsx` (add Contact section with id="contact" and Footer)

## Instructions for the coding agent

1. Create `Contact` component: displays heading ("Get in Touch" or "Contact"), and clickable buttons/links for socials/apps (Instagram, email, phone, etc.).
2. Each link uses `href="https://..."` or `mailto:` — no form submission.
3. Style links as buttons or styled anchors matching the design (cherry red filled or gold outlined).
4. Create `Footer` component: copyright text ("© Andrea Boban"), optional secondary links.
5. Use CSS variables. On mobile: contact buttons stack full-width.

## What not to do

- Do not create a form that submits or tries to send email
- Do not add real phone/email unless Andrea provides them — use placeholder text
- Do not add social media embed widgets

## Done when

- Contact section shows clickable social/app links styled as buttons
- Footer shows copyright
- Both are styled with the theme

## Verification steps

- [ ] Contact links are visible and clickable
- [ ] Links open correct apps/sites (or relevant placeholder URLs)
- [ ] Footer displays copyright text
- [ ] Design check: follows design.md — CTA button styling, clean footer

## Localhost test before continuing

- Click each contact link — does it navigate to the expected URL or app?
- Is the footer visible at the bottom?
- Resize to phone width — do contact buttons stack and remain tappable?

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If links are broken or the contact section is not visible, fix before continuing.

## Status

Not started