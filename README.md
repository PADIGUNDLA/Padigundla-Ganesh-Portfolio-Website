# Padigundla Ganesh Portfolio

A responsive DevOps and cloud engineering portfolio built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Features

- Dark/light theme with persistence
- Responsive desktop and mobile navigation
- Professional profile, skills, projects, experience, and education sections
- Downloadable DevOps resume
- Accessible controls and reduced-motion support
- Custom 404 route
- SEO and Open Graph metadata
- Contact form that opens a prefilled email draft instead of pretending to submit remotely
- GitHub Actions CI and GitHub Pages deployment

## Local development

Requirements: Node.js 24.15 or later and npm. jsdom in the test stack requires Node 22.22.2 or Node 24.15+.

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## Quality commands

```powershell
npm run typecheck
npm run lint
npm run test
npm run format
npm run build
npm run preview
```

## Personal data

Centralized profile values are in `src/data/profile.ts`.

The repository currently leaves the professional email and LinkedIn URL unconfigured. They are intentionally displayed as update-required placeholders. Add verified values before publishing personal contact information.

The AWS project is described as locally validated rather than deployed unless deployment evidence exists.

## Contact form configuration

The form currently opens the user's email application. Add `profile.email` in `src/data/profile.ts` to enable it with the verified address. No frontend-only form should be described as sending email.

## GitHub Pages

The Vite base path is `/Padigundla-Ganesh-Portfolio-Website/`. After pushing to `main`, `.github/workflows/deploy.yml` runs checks and deploys `dist` to Pages.

In GitHub repository settings, set Pages source to **GitHub Actions**.

## Deployment

```powershell
npm ci
npm run typecheck
npm run lint
npm run test
npm run build
git add .
git commit -m "Build DevOps portfolio"
git push origin main
```
