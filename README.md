# Noah Luvisia: Portfolio

React 19 + TypeScript + Vite + Tailwind CSS v4. No animation library: scroll reveals use one shared
`IntersectionObserver` and CSS transitions (transform/opacity only).

## Scripts
- `npm run dev`: local dev server (served under `/Noah-portfolio/`)
- `npm run build`: type-check + production build
- `npm run preview`: preview the production build
- `npm run lint`

## Where to edit things
| What | File |
| --- | --- |
| Name, email, GitHub, **LinkedIn URL**, nav links | `src/data/site.ts` |
| Projects (text, tags, links, images) | `src/data/projects.ts` |
| Skills and "currently learning" | `src/data/skills.ts` |
| Colours, fonts, shared button/card styles | `src/index.css` (`@theme` block) |
| Page title, description, social preview | `index.html` |

## Images
Put images in `public/images/` as WebP, then reference them as `images/<file>.webp` in `projects.ts`.
Always give the real `width` and `height` so the page never shifts while loading.

## Deploying to GitHub Pages
`vite.config.ts` already sets `base: '/Noah-portfolio/'`. Build, then publish `dist/`
(for example with a GitHub Actions Pages workflow, or `npx gh-pages -d dist`).
