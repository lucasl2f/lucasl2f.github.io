# Lucas Fonseca — Portfolio

Personal portfolio and blog, live at https://lucasl2f.github.io.

Built with [Astro](https://astro.build), Tailwind CSS 4, Preact and MDX.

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

- `src/pages/` — pages; projects live in `projects/{games,movies,softwares}` and blog posts in `blog/posts`
- `src/layouts/` — page and markdown layouts
- `src/components/` — UI, layout, portfolio and blog components
- `public/images/` — static images

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
