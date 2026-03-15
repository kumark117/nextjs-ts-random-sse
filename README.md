# Real-time Random Number Streamer with Configurable Frequency

A small **Next.js 14 (App Router) + TypeScript** demo that streams random numbers from the server to the browser using **Server-Sent Events (SSE)**. The user can configure the **interval (frequency)** of the stream and switch between a **live chart view** and a **list view**, with basic in-memory statistics.

## Tech stack

- **Next.js 14+** with **App Router** (`app/` directory)
- **TypeScript**
- **Node.js runtime** for SSE route handlers
- **Tailwind CSS** for styling

## Features

- **SSE endpoint** at `/api/stream`:
  - Query parameter: `interval` (ms), e.g. `/api/stream?interval=500`
  - Streams random numbers in the range `0–100` with timestamp and sequence number
- **Configurable frequency**:
  - Interval input (ms) with Start / Stop / Reset controls
- **Two views** (toggle in the UI):
  - **Chart view (default)**: live SVG line chart of recent values
  - **List view**: scrollable table of recent values
- **Live stats**:
  - Count, min, max, average, and latest value (with time and sequence)
- **No persistence**:
  - All data is in-memory in the browser; reload clears everything

## Getting started

### 1. Install dependencies

From the project root:

```bash
npm install
```

### 2. Run the dev server

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

### 3. Use the app

1. Optionally adjust the **Interval (ms)** field (e.g. 500).
2. Click **Start** to open an SSE connection and begin streaming.
3. Watch the **chart view** update in real time.
4. Toggle to the **List view** to see individual events.
5. Use **Stop** to close the stream and **Reset** to clear values/stats.

## Project structure (high level)

- `app/layout.tsx` – root layout and global styling
- `app/page.tsx` – main page that renders the client UI
- `app/RandomStreamClient.tsx` – main client component (views, toggle, orchestration)
- `app/api/stream/route.ts` – SSE endpoint (Node runtime)
- `hooks/useRandomStream.ts` – SSE client hook (EventSource, buffering, stats)
- `app/components/RandomStreamControls.tsx` – interval input + Start/Stop/Reset
- `app/components/RandomStreamStats.tsx` – stats card
- `app/components/RandomStreamChart.tsx` – chart view
- `app/components/RandomStreamList.tsx` – list view

## Deploying to Vercel

This app is designed to deploy cleanly to **Vercel**:

- Uses the **App Router** and a **Node.js runtime** route handler for SSE.
- No environment variables or databases are required.

Typical steps:

1. Push this project to a Git repository (GitHub, GitLab, etc.).
2. Create a new project in Vercel and import the repo.
3. Use the default **Next.js** build settings.

Once deployed, you can visit the Vercel URL and use the streamer the same way as locally.

