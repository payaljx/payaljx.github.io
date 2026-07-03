# Payal Jadhav — Portfolio

Static recreation of payaljadhavv.wixsite.com/payal-1 — plain HTML/CSS/JS, no build step, GitHub Pages-ready.

## Structure
- `index.html` — Home (hero, about, skills, travel collage with hover-swap photos)
- `projects.html` — 8 university/business-game projects with image galleries
- `education.html` — degrees + thesis link
- `work.html` — redirect stub to index (page removed; safe to delete before deploying)
- `css/style.css`, `js/main.js` — shared styles and interactions

## Images
Images currently load from the Wix CDN (they work as long as the old Wix site exists).
To make the site fully self-contained, run once:

```bash
bash fetch_images.sh
```

This downloads every referenced image into `images/` (and the thesis PDF into `files/`) and rewrites the HTML to use local copies. Commit the result.

## Deploy to GitHub Pages
1. Create a repo (e.g. `payaljadhavv.github.io` for a root URL, or any name for `/<repo>/`).
2. Push this folder's contents to the `main` branch.
3. Repo Settings → Pages → Source: `main` / root.
4. Site goes live at `https://<username>.github.io/` (or `/<repo>/`).

## Interactions (replacing Wix's)
Scroll-reveal animations, glitch-pulse hero headline, floating gradient orbs, spinning dashed ring on the profile photo, hover-lift skill cards, custom galleries with arrows/dots/keyboard/swipe, click-to-zoom lightbox on all gallery and travel images, sticky nav with scroll state, mobile hamburger menu, back-to-top button.
