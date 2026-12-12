# Phiro Frontend

Frontend for the Phiro take-home test: a product catalog, a product detail page and a job status page.

In the app, a "job" from the brief is called an "order", because that is the word a furniture customer knows. The "Order" button starts the long-running job and the "Orders" page is the job status page.

## Project note for Phiro

### Overview

- I design this application toward the perspective of a user who buys furniture online. Focus on UX/UI and bring the smooth, straightforward, simple-to-use feeling while keep consistency across page and behavior.
- Handle edge cases, error states, loading states, empty states properly, slow connection, multiple devices, screen sizes and show clear message for user to understand.

### Project Scaffold

The folder structure and coding conventions follow the style I use in my work at Employment Hero.

### Component design

- Inspired from my previous work at Employment Hero too, the naming and the file type like apiCalls, hooks, utils, component.
- I use `index.tsx` as the entry point for each module.
- All components should be lazy-loaded.
- External libraries: Use `useQuery` hook from TanStack Query for data fetching and caching. Use `useInfiniteQuery` hook from TanStack Query for pagination.

### Design stuff

- At first, I keep really simple design for those pages compare to my portfolio website, no fancy style, animation, transition effects for this take-home project.
- Focus on feature and UX rather than design.
- When most of feature are accomplished, I'll gradually enhance the design as well as animation
- Color palette: I consult color palette on Pinterest for interior design style

### Keyboard Support

- Use AI to assist
- Based on the Web Content Accessibility Guidelines (WCAG) for keyboard and screen reader support.
- The focus follows the user: to the new page after navigation, to the search box after clearing it, and to the order after cancelling it.
- Screen readers announce the position of each product in the full list, for example 5 of 10,000, because only the visible products are in the page.

| Where       | Keys                            | What happens                            |
| ----------- | ------------------------------- | --------------------------------------- |
| Every page  | `Tab`, `Shift+Tab`, `Enter`     | Move between the controls and use them  |
| Every page  | First `Tab`, then `Enter`       | Skip the logo and the menu              |
| 360° slider | `←` `→`, `Page Up`, `Page Down` | Rotate by one angle, or by several      |
| 360° slider | `Home`, `End`                   | Go to the first or last angle           |
| 360° image  | `←` `→` `↑` `↓`                 | Move around the image, after zooming in |
| Info icon   | `Escape`                        | Close the explanation                   |

In Safari, links need `Option+Tab`, unless "Press Tab to highlight each item on a webpage" is on in the settings.

### 3D feature

- Use AI to assist
- On a slow connection, the four main sides load first, one by one, so the customer can rotate the product as soon as possible. The other angles follow.
- Known limit: the backend serves each angle as a 1920px PNG of about 945 kB, so the 36 angles are about 33 MB. Smaller images from the backend would help the most. In a quick test, one angle as a 640px JPEG was 27 kB. The full size would then only be needed for zooming.

### Manual test plan

- I manually tested on my real device for desktop, mobile, and tablet devices
- I tested all the pages for across different browsers like chrome, safari,firefox
- I tested on performance for different network conditions (fast, slow, on 4g, on 3g, on slow 3g, etc)
- I tested on behaviors like hover, clicking, typing, scrolling, touching, dragging, swiping, pinch and zoom

## Requirements

- Docker with Docker Compose. With Docker Desktop, make sure it is running first.
- Node.js 22.22.2+, 24.15+ or 26+, for development and tests. Not needed to run the frontend with Docker.

## Run it locally

### 1. Start the backend

The backend is a separate repository. It uses SHA-256, so it cannot be a submodule of this one.

```bash
git clone https://github.com/Phiro-An/phiro-mock-backend.git
cd phiro-mock-backend
```

Download the image library from [Google Drive](https://drive.google.com/drive/u/0/folders/1-ndtBh9LZIKL2LDPncBwklS6FVm91qzO) and extract it so that `./assets/manifest.json` exists. Do this **before** the next command, otherwise the container stops at startup.

```bash
docker compose up --build -d
```

http://localhost:8000/health should return `{"status":"ok","assets_loaded":10000}`.

### 2. Start the frontend

Outside the `phiro-mock-backend` folder:

```bash
git clone https://github.com/kp8997/phiro-exam-frontend.git
cd phiro-exam-frontend
```

Then choose one of the two options and run its commands in this folder.

#### Option A: Docker

```bash
docker compose up --build -d
```

Open http://localhost:3000. nginx serves the production build and proxies `/api` and `/img` to the backend on port 8000 of your machine.

To use other ports, set `WEB_PORT` for the frontend and `API_URL` for the backend:

```bash
WEB_PORT=3001 API_URL=http://host.docker.internal:8001 docker compose up --build -d
```

If the page does not load, check `docker compose ps` and `docker compose logs`.

#### Option B: Node.js, for development

```bash
npm install
npm run dev
```

Open http://localhost:5173. The dev server proxies `/api` and `/img` to `http://localhost:8000`. For a backend on another port, use `API_URL=http://localhost:8001 npm run dev`.

### 3. Stop

- Frontend with Docker: run `docker compose down` in the folder of this repository.
- Frontend with Node.js: press `Ctrl+C`.
- Backend: run `docker compose down` in the `phiro-mock-backend` folder.

## Checks and tests

These need Node.js. Run `npm install` first.

```bash
npm run lint
npm run format:check
npm run typecheck
npm test              # unit and component tests, no backend needed
```

The end-to-end tests run in Chromium against the real backend, so start it first:

```bash
npx playwright install chromium   # first time only
npm run test:e2e
```

The backend allows 120 requests per minute. If a test run reaches that limit, the app waits and continues, so the run can pause for up to a minute.

## Production build

```bash
npm run build
npm run preview
```

## Project structure - Example on a module

```
src/
├── App/            # Providers
├── routes/         # Route definitions, one lazy chunk per module
├── modules/        # One folder per feature
│   ├── catalog/
│   │   ├── apiCalls/     # One hook per endpoint
│   │   ├── components/   # index.tsx is the page
│   │   ├── types.ts
│   │   └── index.ts      # Module entry point
│   ├── productDetail/
│   └── jobs/
├── shared/         # API client and layout
└── testHelpers/
e2e/                # Playwright tests
```

Tests live in a `__tests__` folder next to the code and end in `.spec.ts(x)`.

## Stack

React, TypeScript, Vite, React Router, TanStack Query, TanStack Virtual, @use-gesture/react, Tailwind CSS, Lucide icons, the Newsreader font (self-hosted, OFL license), Vitest, React Testing Library, Playwright and nginx (Docker).

## Myself & AI disclosure

I completely directed this project: the stack, code conventions, design direction, UX decisions and testing on real devices. Claude Code (Anthropic) wrote most of the code under my direction, including the pages, the tests and the setup part of this README.
