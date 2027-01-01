# Rutwik Tambe — Portfolio Website

A cinematic, single-page director's portfolio for **Rutwik Tambe** (`AI Artist & Motion Graphic Designer`, Mumbai, India).

Zero build step required. Open `index.html` directly in any browser, or deploy the entire folder to Netlify, Vercel, or GitHub Pages.

## File Structure

- `index.html` — Semantic page structure (Hero → Selected Work → Services → About Me → My Process → Contact + Screening Room modal)
- `styles.css` — Obsidian cinema theme, responsive grid (with true `9:16` frames for vertical films), and subtle scroll motion
- `config.js` — **Single file to edit** when adding your real videos, portrait photo, email, and LinkedIn link
- `script.js` — Smooth scroll progress, mobile menu, category filters, Screening Room video modal, copy-email button, and mailto brief composer
- `assets/` — Current cinematic visual placeholders (`.jpg`)

## How to Replace Placeholders

1. Open `config.js`.
2. Update `profile.email`, `profile.linkedinUrl`, and `profile.linkedinLabel`.
3. Save your real portrait into `assets/` and update `profile.portraitSrc`.
4. Create `assets/videos/` and drop your `.mp4` files inside, then set `videoSrc` for `showreel` and each item in `works` (for example: `videoSrc: "assets/videos/pujo-elo.mp4"`).
5. Replace the `posterSrc` thumbnails with actual hero frames from each film whenever ready.

## Notes

- Piece #3 (`Claude AI — Live Translation Concept`) is explicitly labeled as a **Concept Film**.
- All contact links and video frames marked as placeholders are ready to swap without altering layout or styling.
- When you switch from placeholder mode to real `.mp4` files, also remove or update the placeholder disclaimer line near the bottom of `#work` in `index.html` and the `PLACEHOLDER` micro-badges on the contact card / portrait once replaced.
