# Amir Hosseini — Personal Portfolio

A personal portfolio showcasing practical work in **workflow automation, AI-powered workflows, API integrations, and CRM automation**.

**Website:** [https://amirhosseini-vel.github.io](https://amirhosseini-vel.github.io) (available after the first successful GitHub Pages deployment)

## Featured work

The current portfolio presents three related stages of a lead-management automation series:

1. **Lead Intake Automation** — authenticated intake, validation, storage, and notification.
2. **AI Lead Scoring & Human Approval** — AI-assisted qualification and human-reviewed follow-up.
3. **AI Lead Intake & CRM Integration** — EspoCRM contact lookup/creation and duplicate prevention.

Each project has a dedicated case-study page with its repository, available demo, workflow summary, and screenshots.

## Technology

- Astro (static-first site generation)
- TypeScript
- Astro Content Collections for project and article content
- CSS for layout, visual effects, and interactions
- GitHub Actions + GitHub Pages for deployment

## Run locally

**Requirements:** Node.js `>=22.23.4` and npm.

```bash
npm install
npm run dev
```

Open the local address printed by Astro.

## Build and preview

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`. The deployment workflow installs dependencies with npm before building.

## Content editing

- Personal details and social/contact links: `src/config/site.ts`
- Projects: `src/content/projects/`
- Articles: `src/content/articles/`
- Main visual tokens: `src/styles/tokens.css`
- Shared styles: `src/styles/global.css`

See [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) for step-by-step content updates.

## Architecture and operations

- [ARCHITECTURE.md](./ARCHITECTURE.md) — source structure and rendering model
- [CONTENT_GUIDE.md](./CONTENT_GUIDE.md) — adding projects, articles, and contact methods
- [DEPLOYMENT.md](./DEPLOYMENT.md) — GitHub Pages setup and deployment
- [ROADMAP.md](./ROADMAP.md) — implemented and planned improvements

## Deployment

The repository is intended to be named `amirhosseini-vel.github.io` and deployed as a GitHub Pages **user site**. Pushes to `main` trigger the workflow at `.github/workflows/deploy.yml`.

The site URL is configured in `src/config/site.ts`. Because this is a user-site repository, no subpath `base` is required.

## Accuracy and scope

The projects are personal prototypes demonstrated with synthetic test data. They are not presented as production deployments or client engagements. Technical descriptions are based on the corresponding project repositories and documented tests.

## Project image assets

Project screenshots are loaded from the corresponding public project repositories on GitHub using raw file URLs. This avoids duplicating the same screenshots across repositories. Keep the source repository paths stable, or update the project content files when a screenshot is renamed.
