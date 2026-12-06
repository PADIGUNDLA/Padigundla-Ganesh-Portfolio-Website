# Padigundla Ganesh — DevOps & Cloud Engineering Portfolio

A responsive, single-page portfolio for presenting Padigundla Ganesh's profile, skills, projects, experience, learning roadmap, and education. It is built with React and TypeScript, styled with Tailwind CSS and custom CSS, and published as a static site on GitHub Pages.

## At a glance

- **UI:** React 19, TypeScript, React Router, Tailwind CSS, Framer Motion, and Lucide icons
- **Build and hosting:** Vite builds static files into `dist/`; GitHub Pages serves the production site
- **Quality checks:** TypeScript, ESLint, Vitest, React Testing Library, and Prettier
- **Contact:** A validated form opens a prefilled email draft in the visitor's email application; it does not send data to a server
- **Responsive/accessibility details:** Mobile navigation, keyboard focus styles, semantic page sections, descriptive project-diagram text, and a reduced-motion CSS preference

## Page and application flow

The app renders its content from typed data, while React components provide navigation, layout, and interaction. Vite uses the site root while developing locally and the repository subpath when building for GitHub Pages.

```mermaid
flowchart TD
    Visitor[Visitor's browser] --> Router[React Router]
    Router --> Portfolio[Portfolio page]
    Router --> NotFound[Custom 404 page]
    Portfolio --> Sections[Profile · Skills · Projects · Experience · Roadmap · Education · Contact]
    Sections --> Data[src/data/profile.ts]
    Sections --> Static[Resume · icons · project diagrams]
    Contact --> Mail[Visitor's email application]
    Data --> Build[Vite production build]
    Static --> Build
    Build --> Dist[dist/ static files]
    Dist --> Actions[GitHub Actions quality checks]
    Actions --> Pages[GitHub Pages deployment from main]
```

### Project diagrams

The portfolio includes original SVG diagrams used in the featured project cards:

**Cloud-native CI/CD and observability workflow**

![Cloud-native workflow from GitHub source through Jenkins, Docker, Kubernetes, and observability](public/cloud-platform-flow.svg)

**AWS infrastructure workflow**

![AWS traffic flow through a load balancer and Auto Scaling group, with CloudWatch and SNS](public/aws-infrastructure-flow.svg)

## Portfolio content

The page contains these sections:

1. **Home:** introduction, role, GitHub profile, and downloadable resume
2. **About:** professional summary and education highlights
3. **Skills:** grouped cloud, DevOps, operating-system, scripting, monitoring, and networking skills
4. **Projects:** project descriptions, status, technologies, architecture diagrams, workflows, responsibilities, and learning outcomes
5. **Experience:** training and internship experience
6. **Learning roadmap:** completed, current, in-progress, and next learning stages
7. **Education:** degree, institution, dates, and CGPA
8. **Contact:** configured contact details and the email-draft form

The dark/light theme is saved in browser storage. The navigation collapses on smaller screens, and the 404 route provides a link back to the portfolio.

## Repository layout

```text
.
├── .github/workflows/deploy.yml  # CI checks and GitHub Pages deployment
├── docs/ARCHITECTURE.md          # Additional architecture notes
├── public/
│   ├── Ganesh-DevOps-Resume.docx # Downloadable resume
│   ├── aws-infrastructure-flow.svg
│   ├── cloud-platform-flow.svg
│   └── favicon.svg
├── src/
│   ├── data/profile.ts           # Typed profile, skill, project, and education content
│   ├── test/setup.ts             # Shared Vitest and Testing Library setup
│   ├── App.test.tsx              # Portfolio interaction and route tests
│   ├── App.tsx                   # Page sections, navigation, contact form, and 404
│   ├── index.css                 # Theme tokens, component styles, responsive rules
│   └── main.tsx                  # React entry point and router
├── index.html                    # Document metadata and app mount point
├── vite.config.ts                # Vite, base paths, and Vitest configuration
└── package.json                  # Scripts and dependencies
```

## Run locally

Requirements: **Node.js 24.15 or later** and npm. The test environment's jsdom dependency requires Node 22.22.2 or Node 24.15+; this project sets Node 24.15+ as its supported minimum.

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/`). In development the app is served at `/`; the GitHub Pages subpath is applied only to production builds.

## Validate and build

Run the same core checks used by CI:

```powershell
npm run typecheck
npm run lint
npm run test
npm run build
```

Other useful commands:

| Command                | Purpose                                                         |
| ---------------------- | --------------------------------------------------------------- |
| `npm run dev`          | Start the local Vite development server                         |
| `npm run format`       | Check formatting with Prettier                                  |
| `npm run format:write` | Format project files with Prettier                              |
| `npm run test:watch`   | Run Vitest in watch mode                                        |
| `npm run preview`      | Preview the production build locally; run `npm run build` first |

The production output is written to `dist/`. The `postbuild` script also copies the entry page to `dist/404.html`, allowing GitHub Pages to load the React Router 404 view for unknown URLs.

## Update personal information

Edit [`src/data/profile.ts`](src/data/profile.ts) to update the profile, skills, project descriptions, experience, roadmap, and education. The existing email and LinkedIn fields are intentionally empty and shown as configuration reminders.

Before enabling contact:

1. Add a verified professional email to `profile.email`.
2. Add a verified LinkedIn URL to `profile.linkedin`, if desired.
3. Check all profile, project, education, and resume details for accuracy.

When an email is configured, the form validates the visitor's name, email address, and message, then creates a `mailto:` draft. The site has no email backend and does not transmit form submissions. The AWS infrastructure project is marked **Locally validated**; that status should only be changed if its deployment is verified.

Replace `public/Ganesh-DevOps-Resume.docx` to update the downloadable resume. Keep project diagrams in `public/` and update their descriptions or paths in the corresponding project data.

## GitHub Pages deployment

The production base path is `/Padigundla-Ganesh-Portfolio-Website/`. `src/main.tsx` uses Vite's `BASE_URL` for router links, and resume, favicon, and project-diagram URLs use the same base so they work both locally and on the published site.

The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. Runs on pushes to `main` and pull requests.
2. Installs the locked dependencies with `npm ci`.
3. Runs typecheck, lint, tests, and a production build.
4. On pushes to `main`, uploads `dist/` (including the `404.html` fallback) and deploys it to GitHub Pages.

To publish changes, commit and push them to `main` after the checks pass. GitHub Actions performs the deployment; a separate manual `git add .` is not required and may accidentally include unrelated local files.
