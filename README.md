# Manu Martin portfolio

Astro static site. `npm install`, then `npm run dev` or `npm run build` (output in `dist/`).

## Editing content
All text lives in `src/data/` (`profile.js`, `projects.js`, `skills.js`, `experience.js`).

## Implementation notes
- **Components:** Hero, About, SkillsCloud, ProjectGrid, ProjectCard, CaseStudyPreview, WorkflowCanvas, OpenSource, ExperienceTimeline, ContactCTA.
- **Project cards:** add an entry to `projects.js`. Give it `image` for a screenshot or `code` for a terminal mockup.
- **Case-study routing:** `src/pages/projects/[slug].astro` builds one page per entry. Links are relative, so the site works under any base path.
- **Images:** pre-sized WebP in `public/img`, with width and height set and lazy loading below the fold.
- **Metadata:** title, description, canonical, Open Graph and JSON-LD are in `src/layouts/Base.astro`. Change the URL there and in `astro.config.mjs` if the site moves.
- **Workflow:** `src/scripts/workflow.js`, bundled by esbuild into `public/workflow.js`.
- **Contact form:** opens a mail draft. To receive submissions directly, point the form at a form service.
- **Contribution graph:** loaded from the third-party service ghchart.rshah.org.
- **Blog:** not included until there are articles to list.

## Deploy
Push this folder to the `main` branch of the `portfolio` repository, then set Settings > Pages > Source to **GitHub Actions**.
