# Lucas Fonseca — Portfolio

Personal portfolio and blog, live at https://lucasl2f.github.io.

Built with [Astro](https://astro.build), Tailwind CSS 4 and MDX.

## Development

Requires Node.js 22.23.4 or newer.

```sh
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # production build into ./dist
npm run preview  # preview the production build
npm run lint     # ESLint
npm run check    # Astro type check
```

## Structure

- `src/content/` — projects (`projects/{games,movies,softwares}`) and blog posts (`blog`), in Markdown or MDX
- `src/content.config.ts` — the frontmatter fields each of those accepts
- `src/pages/` — pages and routes
- `src/layouts/` — page, project and post layouts
- `src/components/` — UI, layout, portfolio and blog components
- `public/images/` — static images

## Adding content

The file name becomes the URL: `src/content/projects/games/my-game.md` is published at `/projects/games/my-game`.

```yaml
---
title: "My Game"
pubDate: 2026-01-31
description: "Game"
languages: ["godot"] # keys from src/utils/languages.ts
youtubeLink: "https://youtu.be/VIDEO_ID" # optional
image:
  url: "/images/projects/my-game.jpg" # file in public/
  alt: "Thumbnail of My Game."
---
```

Blog posts go in `src/content/blog/` and are published under `/blog/posts/`. They also take `author` and `tags`, and have no `youtubeLink`.

A missing, misspelled or unknown field stops the build with a message naming the file.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
