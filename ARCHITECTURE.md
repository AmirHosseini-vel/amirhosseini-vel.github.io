# Architecture

## Overview

This is a static-first Astro website. Content is authored as Markdown and compiled into static HTML at build time. There is no application backend, database, authentication layer, or runtime API requirement for the current feature set.

## Source map

```text
src/
├── components/
│   ├── home/          # Homepage sections
│   ├── layout/        # Header and footer
│   └── ui/            # Reusable UI and brand icons
├── config/
│   └── site.ts        # Personal identity, URLs, navigation, contact config
├── content/
│   ├── projects/      # Project case studies (Markdown + frontmatter)
│   └── articles/      # Article content (Markdown; drafts are excluded)
├── layouts/           # Base, project/article layout components
├── lib/               # Content helpers
├── pages/             # Astro file-based routes
├── scripts/           # Small browser-side interactions
└── styles/            # Design tokens and global CSS

public/                # Static files copied as-is (favicon)
.github/workflows/     # GitHub Pages deployment workflow
```

## Rendering and routes

- `/` renders the homepage.
- `/projects/<slug>/` is generated from each entry in `src/content/projects/`.
- `/articles/` and `/articles/<slug>/` are generated when at least one non-draft article exists.
- `/robots.txt` is generated from the configured site origin.
- The sitemap integration is enabled when `site.url` is configured.

## Configuration

`src/config/site.ts` is the central source for the name, title, description, headline, contact email, social URLs, navigation, and canonical site origin.

Use `null` for social/contact URLs that are not available yet. Components filter out empty URLs rather than rendering broken links.

## Content collections

Project entries are defined in `src/content/projects/*.md`. Their frontmatter schema is validated in `src/content.config.ts`. Project thumbnails and gallery screenshots are public raw GitHub URLs from the corresponding source repositories and are rendered as lazy-loaded images. This avoids maintaining duplicate binary copies in the portfolio repository.

Articles use `src/content/articles/*.md`. Draft articles are excluded from generated routes and the article index. See `CONTENT_GUIDE.md` before adding content.

## Visual system

- Design tokens: `src/styles/tokens.css`
- Global elements and shared button/glass styles: `src/styles/global.css`
- Component-level layout and responsive styles live with their Astro components.
- Interaction code is intentionally small and lives in `src/scripts/effects.ts` and the header component.

## Deployment model

The repository is intended to be the GitHub Pages user-site repository `amirhosseini-vel.github.io`. It is published from the `dist/` output by GitHub Actions. This special repository name serves the site at the domain root, so no Astro `base` subpath is required.
