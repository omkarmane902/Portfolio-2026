# Onkar Mane – Portfolio (React + Vite)

    npm install
    npm run dev        # http://localhost:5173
    npm run build

## Deploy to GitHub Pages

Push to the `main` branch to build and deploy the site automatically. The live
site will be available at https://omkarmane902.github.io/Portfolio-2026/ after
the first GitHub Actions deployment completes. In the repository settings,
ensure GitHub Pages is configured to use **GitHub Actions** as its source.

## Where to edit
- `src/data/portfolio.js` – ALL text: profile, skills, projects (`url` = live link, `code` = GitHub), services, journey, testimonials
- `public/Resume.pdf` – replace with your resume (same name)
- `public/onkar.jpg` – your portrait (3:4)
- `public/projects/*.jpg` – project screenshots (16:10). Projects with a `url` get a live screenshot automatically.

## Layout system
- Container: 1280px (1360px at 2xl), fluid gutter 16–32px (`--container`, `--gutter`)
- Section spacing: `--section-y` 80px → 72 → 64 → 52 as the screen shrinks

## 6 breakpoints (see `src/styles/responsive.css`)
| name | width | notes |
|------|-------|-------|
| xs | ≤480 | small phones, logo text hidden, stacked buttons |
| sm | ≤640 | phones, 4-column keyboard, Resume button hidden |
| md | ≤768 | tablets portrait, single-column timeline, no sticky cards |
| lg | ≤1024 | tablets landscape, 2-column hero, stacked skills/contact |
| xl | ≤1279 | collapsed header (icon dropdown menu) |
| 2xl | ≥1536 | wider container, largest type |

## Typography
Root font size steps with the breakpoints (15 → 15.5 → 16 → 16.5 → 17 → 17.5 → 18px) so every rem-based size scales together.
Headings: Kanit · Body: Inter · Icons: Material UI (rounded) + Font Awesome brands.
