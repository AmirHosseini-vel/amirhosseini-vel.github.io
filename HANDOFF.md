# Portfolio handoff — source committed; Pages activation pending

## Project status

The Astro portfolio source is present and structured. Phase 1–6 implementation is recorded by the original handoff. This package completes the publishing configuration and documentation. The initial GitHub import does not include `package-lock.json`; the Pages workflow uses `npm install`. Generate and commit a lockfile during the next local development session for reproducible installs.

## Deployment configuration added

- GitHub Pages user-site origin configured as `https://amirhosseini-vel.github.io` in `src/config/site.ts`.
- Astro sitemap integration is enabled.
- The Open Graph preview reuses the Project 03 workflow overview image hosted in the public project repository.
- `.github/workflows/deploy.yml` added with explicit Node 24 setup, npm installation, static build, artifact upload, and GitHub Pages deployment.
- Node engine requirement aligned with Astro's declared minimum (`>=22.23.4`); GitHub Actions uses Node 24.
- README, architecture, deployment, content guide, and roadmap documentation added.

## Local commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

Node.js `>=22.23.4` is required by the installed Astro dependency. Node 24 is used in GitHub Actions.

## Remaining one-time setup

1. In repository Settings → Pages, set Source to GitHub Actions if it is not already selected.
2. Check the `Deploy to GitHub Pages` run in the Actions tab.
3. Open `https://amirhosseini-vel.github.io` after a successful deployment.

## Validation notes

The source bundle was inspected for structure, project content, config, and obvious embedded secrets. No `.env` files, `node_modules`, `dist`, or `.git` folder are committed.

A local production build could not be completed in this environment: the available Node version is `22.16.0`, below Astro's declared `>=22.23.4` minimum, and npm dependency downloads failed because the package registry could not be resolved. The GitHub Actions build uses Node 24 and will be the authoritative build check after the repository is created.

The earlier handoff mentioned five npm audit findings in build-time dependencies. A fresh audit could not be run without registry access. Do not use `npm audit fix --force`; review advisories and upgrade deliberately when network access is available.

## Future edits

- X profile: update `site.social.x` and optional `site.social.xMessage` in `src/config/site.ts` after creating the account.
- Projects: add Markdown entries in `src/content/projects/`.
- Articles: follow `CONTENT_GUIDE.md`; the article navigation appears when the first non-draft article exists.
- Custom domain: optional; see `DEPLOYMENT.md` before changing the canonical site URL.
