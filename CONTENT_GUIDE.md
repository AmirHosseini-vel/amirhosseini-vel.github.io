# Content Guide

## Update personal details and links

Edit `src/config/site.ts`.

- Update name, professional title, headline, and descriptions in the `site` object.
- Set `social.x` after creating the X account.
- Set `social.xMessage` only if a suitable direct-message URL is available; otherwise the X profile link is used.
- Add future social/contact links in the central `social` object. Components should only render configured links.
- Update `site.url` only when the canonical website address changes.

## Add a project

1. Create a Markdown file in `src/content/projects/`, for example `project-name.md`.
2. Copy the frontmatter structure from an existing project entry.
3. Set a unique `order`, `title`, `summary`, `tags`, `repo`, `accent`, and `flow`.
4. Set `image` to a public raw GitHub URL for a real project screenshot and provide meaningful `alt` text.
5. Add a `video` URL only when a demo is available.
6. Add screenshots to the relevant project repository and list their public raw GitHub URLs in `shots` with descriptive captions.
7. Use only verified features, results, and project details. Do not invent clients, results, or metrics.
8. Run `npm run dev`, review the homepage and project detail page, then run `npm run build`.

The project card and detail page are generated from the content entry. No manual page component is required for each project.

## Add an article

1. Copy `src/content/articles/template.md`.
2. Save it as a lowercase, hyphenated filename in `src/content/articles/`, for example `webhook-security.md`.
3. Fill in `title`, `description`, `date` (`YYYY-MM-DD`), and `tags`.
4. Keep `draft: true` while writing. Set `draft: false` or remove the field when ready to publish.
5. Write the article in Markdown. Start content headings at `##` because the article title is the page `h1`.
6. Run `npm run dev` and review the article. Run `npm run build` before publishing.

When at least one non-draft article exists, the article index and Articles navigation item appear automatically.

## Add images to articles

Place optimized images in an appropriate subfolder under `src/content/articles/` and use a relative Markdown image path with descriptive alt text.

## Update contact methods

Edit only `src/config/site.ts`. Do not hardcode a new social URL inside multiple components. Keep unavailable channels as `null` so the UI does not render a broken link.

## Change appearance

- Colors, typography scale, radius, shadows, and spacing tokens: `src/styles/tokens.css`
- Global layout, buttons, and glass surface styling: `src/styles/global.css`
- Section-specific styles: the relevant component in `src/components/`

After visual changes, inspect both desktop and mobile layouts and respect reduced-motion preferences.

## Project screenshots

Project card and gallery images are configured as public raw GitHub URLs in `src/content/projects/*.md`. Keep the source repository paths stable or update the URLs when moving or renaming screenshots. The Open Graph preview currently reuses the Project 03 main-workflow screenshot.
