# Resume AI Generator — Frontend

React frontend for the Resume AI Generator FastAPI backend.

## Tech Stack

- **Vite** + **React 18** + **TypeScript**
- **React Router v6** — client-side routing
- **TanStack Query v5** — server state management
- **React Hook Form v7** — form handling
- **Tailwind CSS v3** — styling (dark mode supported)
- **Axios** — HTTP client
- **Lucide React** — icons

## Prerequisites

- Node.js 18+
- Backend server running at `http://localhost:8000`

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment**

   Copy `.env.example` to `.env` (already included):

   ```bash
   cp .env.example .env
   ```

   Edit `.env` if your backend is on a different host/port:

   ```
   VITE_API_BASE_URL=http://localhost:8000
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   App will be available at `http://localhost:5173`

## Available Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start Vite dev server with HMR   |
| `npm run build`   | Type-check + production build    |
| `npm run preview` | Preview production build locally |
| `npm run lint`    | Lint TypeScript source files     |

## Pages

| Route      | Page      | Description                                                 |
| ---------- | --------- | ----------------------------------------------------------- |
| `/`        | Generator | Analyze job fit + generate tailored resume/cover letter     |
| `/history` | History   | Browse and download previously generated documents          |
| `/profile` | Profile   | Edit your base profile (all sections)                       |
| `/import`  | Import    | Upload a resume PDF/DOCX to extract and import profile data |

## Features

- **Dark mode** — toggle in the navigation bar; preference persisted in `localStorage`
- **Responsive** — mobile-first single-column layout, two-column on ≥768 px
- **Toast notifications** — success (green), error (red), info (blue), auto-dismiss after 4 s
- **Full loading + error states** — every API call shows a spinner and inline error banner

## Project Structure

```
src/
  api/           # Axios client + typed API functions
  components/    # Shared UI components
  hooks/         # TanStack Query / mutation hooks
  pages/         # Page components (Generator, History, Profile, Import)
  App.tsx        # Route definitions
  main.tsx       # App entry point + QueryClient setup
  index.css      # Tailwind directives
```
