# Architecture

## Stack

- React and React Router
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Vitest and React Testing Library
- Oxlint and Prettier
- GitHub Actions

## Structure

```text
src/
  data/profile.ts   Typed personal, skills, project, experience, and education data
  test/setup.ts     Shared Vitest and Testing Library setup
  App.test.tsx      Portfolio interaction and route tests
  App.tsx           Application composition and primary sections
  index.css         Design tokens and responsive styles
  main.tsx          React entry point and router
public/             Resume, favicon, and project diagrams
.github/workflows/  CI and GitHub Pages deployment
```

## Data boundaries

Personal and project claims live in `src/data/profile.ts`. Presentation components consume typed data. Projects include an explicit implementation status so locally validated work is not presented as deployed infrastructure.

## Rendering

The site is a single-page React application with React Router used for a custom 404 route. Internal navigation uses accessible buttons and smooth section scrolling. `BrowserRouter` uses Vite's `BASE_URL`: `/` in development and `/Padigundla-Ganesh-Portfolio-Website/` in production.

## Deployment

Vite builds a static `dist` folder. The postbuild script copies `index.html` to `404.html` so GitHub Pages can serve the single-page app for unknown URLs and let React Router render its custom 404 view. GitHub Actions validates the build and publishes that folder. Router and public-asset paths derive from the same Vite base path so local development and the Pages subpath remain consistent.
