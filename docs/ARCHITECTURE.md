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
  components/       Reusable UI components when extracted
  data/             Typed personal, skills, project, experience, and education data
  sections/         Section-level components for future extraction
  test/             Test setup
  App.tsx           Application composition and primary sections
  index.css         Design tokens and responsive styles
public/             Resume, favicon, and public static assets
.github/workflows/  CI and GitHub Pages deployment
.azure/             Project plan and implementation notes
```

## Data boundaries

Personal and project claims live in `src/data/profile.ts`. Presentation components consume typed data. Projects include an explicit implementation status so locally validated work is not presented as deployed infrastructure.

## Rendering

The site is a single-page React application with React Router used for a custom 404 route. Internal navigation uses accessible buttons and smooth section scrolling.

## Deployment

Vite builds a static `dist` folder. GitHub Actions validates it and publishes that folder to GitHub Pages. The Pages base path is `/Padigundla-Ganesh-Portfolio-Website/`.
