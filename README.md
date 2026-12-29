# Kixor — Editorial Portfolio

A dark, responsive portfolio for visual editing and motion design, with a featured edit and a searchable video library.

## Run locally

Requires Node.js 22. Run `npm run dev`. Open the localhost URL printed in the terminal.

## Edit quickly

- `index.html` — homepage text and sections
- `work.html` — project gallery page
- `data/portfolio.json` — portfolio content and video links
- `css/cinema.css` — the dark palette, typography and layouts for the home and work pages
- `script.js`, `motion.js` — filtering, video dialog, navigation and motion
- `assets/` — portfolio artwork, video posters and resume; keep original descriptive filenames

## Important supporting files

The root JavaScript modules, `api/`, `lib/`, `config/`, `tools/`, `tests/`, and `server.mjs` are retained because they support the portfolio gallery, external video links, Behance sync, builds or regression tests. Do not delete them without checking references.

## Verify

Run `npm test` and `npm run build`. Check the home page and video library on mobile and desktop before publishing.

No original video files were supplied; external links remain unchanged.


## Video titles
Original owner-provided filenames are preserved in `original-video-names.js`. The known hosted videos have descriptive titles in `video-titles.js` and matching poster frames in `assets/video-posters/`. The site uses a confirmed title or source metadata when available.


## Clean folder structure

- `index.html`, `work.html`: main pages
- `style.css`, `css/cinema.css`: base styles and the dark portfolio design
- `script.js`, `motion.js`: website interactions
- `assets/`: optimized artwork, video posters and resume
- `data/`, `config/`: portfolio content and Behance settings
- `api/`, `lib/`: Behance integration (do not delete if using sync)
- `tools/`, `tests/`: build and validation tools (not deployed)
- `public/`: **generated** deployment folder; not included in source ZIP. Run `npm run build` to recreate.

To preview locally: `npm run dev`. To validate: `npm test`. To deploy on Vercel: `npm run build`. Keep the original content-based video filenames and external video URLs intact.
