# Deployment — GitHub Pages

## Target

- Repository: `AmirHosseini-vel/amirhosseini-vel.github.io`
- Site URL: `https://amirhosseini-vel.github.io`
- Hosting: GitHub Pages
- Build/deploy: GitHub Actions (`.github/workflows/deploy.yml`)

GitHub Pages is available for public repositories on GitHub Free. The special repository name `<username>.github.io` creates a user site at the root domain. See the [GitHub Pages quickstart](https://docs.github.com/en/pages/quickstart).

## One-time setup

1. The public repository is named exactly `amirhosseini-vel.github.io` under the `AmirHosseini-vel` account.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab and watch the `Deploy to GitHub Pages` workflow.
5. After the workflow succeeds, open `https://amirhosseini-vel.github.io` and test the site.

## Automatic updates

Every push to `main` runs the workflow. The workflow sets up Node 24, installs dependencies with npm, runs the production build, uploads `dist/` as a Pages artifact, and publishes it. A package lockfile is not included in this initial repository import; after the first successful local `npm install`, commit the generated `package-lock.json` so future installs can use `npm ci` reproducibly.

A manual run is also available through **Actions → Deploy to GitHub Pages → Run workflow**.

## Important configuration

`astro.config.mjs` sets the canonical site origin to `https://amirhosseini-vel.github.io`. `src/config/site.ts` uses the same origin for canonical URLs, robots.txt, and structured data.

Because the repository is the special user-site repository, do not add an Astro `base` such as `/portfolio`. If you later switch to a normal project repository, the deployment URL and `base` configuration must be reviewed together.

## HTTPS

GitHub Pages supports HTTPS for `github.io` sites. Once published, use the HTTPS URL in social profiles and project links. See [GitHub Pages HTTPS documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https).

## Custom domain later

A custom domain is optional. Do not buy or configure one as part of the initial deployment. When one is acquired, update the canonical `site.url`, configure DNS and GitHub Pages custom-domain settings, and add the appropriate `public/CNAME` file. Follow GitHub's [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages).

## Troubleshooting

- **Workflow is not running:** confirm the workflow file is at `.github/workflows/deploy.yml` and the branch is `main`.
- **Pages permission error:** confirm Settings → Pages → Source is GitHub Actions and the repository Actions permissions allow workflows to run.
- **404 after successful deployment:** verify the repository is named exactly `amirhosseini-vel.github.io` and that the deployment artifact contains `index.html` at its root.
- **Old content appears:** check the latest workflow run and hard-refresh the browser after the deployment finishes.
- **Broken internal links/assets:** confirm the repository is the user-site repository and no project-site `base` path was added.
