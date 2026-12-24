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

- `src/content/` — projects (`projects/{games,movies,softwares}`), blog posts (`blog`), standalone pages (`pages`) and their `translations`, in Markdown or MDX
- `src/i18n/` — interface text per language and the locale helpers
- `src/data/` — profile links
- `src/content.config.ts` — the frontmatter fields each of those accepts
- `src/pages/` — pages and routes
- `src/layouts/` — page, project and post layouts
- `src/components/` — UI, layout, portfolio and blog components
- `public/images/` — static images, at most 200 KB each

## Adding content

The file name becomes the URL: `src/content/projects/games/my-game.md` is published at `/projects/games/my-game`.

```yaml
---
title: "My Game"
pubDate: 2026-01-31
description: "A one-line summary for the card and search engines."
languages: ["godot"] # keys from src/utils/languages.ts
kind: "short" # movies only: short, videoclip or teaser
youtubeLink: "https://youtu.be/VIDEO_ID" # optional
links: # optional buttons, types are listed in src/content.config.ts
  - type: itch
    url: "https://example.itch.io/my-game"
image:
  url: "/images/projects/my-game.jpg" # file in public/
  alt: "Thumbnail of My Game."
---
```

Blog posts go in `src/content/blog/` and are published under `/blog/posts/`. They also take `author` and `tags`, and have no `youtubeLink`, `links` or `kind`.

A missing, misspelled or unknown field stops the build with a message naming the file.

## Languages

English is served from `/` and Brazilian Portuguese from `/pt-br/`.

- **Interface text** is in `src/i18n/en.ts` and `src/i18n/pt-br.ts`. `npm run check` fails if a key is missing from one.
- **Content** is translated in `src/content/translations/pt-br/`, using the same path as the English file: `projects/games/my-game.md` is translated by `translations/pt-br/projects/games/my-game.md`. A translation has only the text:

```yaml
---
title: "My Game"
description: "Um resumo de uma linha."
imageAlt: "Miniatura do jogo My Game."
---
```

Without a translation, the Portuguese page shows the English text. A translation that matches no English file stops the build.

## Deployment

Pull requests run lint, the type check, a build and an image size limit (`.github/workflows/ci.yml`).

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
