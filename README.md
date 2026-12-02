# PulseOps

PulseOps is a Service Intelligence Dashboard built for the SafeAI Full-Stack Engineer take-home. It reads the supplied `service-usage.json` dataset directly. The original dataset is included in this repository; the app creates no sample data and uses no database.

## Features

- Weighted error rate, mean daily p95 latency, and cost per 1,000 requests
- Service filter that preserves raw service labels
- Thirty-day request-volume and error-rate trend
- Service-level breakdown
- Data-quality findings for duplicate, missing, invalid, and inconsistent records
- Responsive layout with refresh, print report, and service-specific findings

## Technology stack

- React and TypeScript
- Vite
- Node.js and Express with TypeScript
- Tailwind CSS
- Recharts
- Vitest and Testing Library

## Architecture

The React client runs in Vite on port 5173. Vite proxies `/api` requests to the Express API on port 3001. The API reads `service-usage.json`, validates records, calculates dashboard aggregates, and emits base data-quality findings. The client scopes those findings by the exact raw service label selected, then handles display and interaction states. The project has no authentication service or database.

## Requirements and installation

- Node.js 20 or newer
- npm 10 or newer

Install dependencies from the project root:

```sh
npm install
```

## Start the complete application

From the project root, start the frontend and backend together with one command:

```sh
npm run dev
```

Open http://localhost:5173. The API listens at http://localhost:3001.

## API endpoints

- `GET /api/health` — API process health
- `GET /api/usage` — original parsed records
- `GET /api/dashboard` — KPIs, daily trend, service breakdown, counts, and quality findings
- `GET /api/dashboard?service=<raw-label>` — dashboard aggregates filtered by the exact raw service label; dataset-wide counts and findings remain available

## Tests and production builds

Run all backend and frontend tests:

```sh
npm test
```

Build both applications:

```sh
npm run build
```

## Data integrity notes

The API retains source records and service spellings. It excludes only extra copies of exact duplicate records from headline calculations, reports that exclusion and the original record count, and flags other suspicious records without relabeling them. Missing values are reported. Finite negative costs remain included as supplied and are flagged. Latency is shown as the arithmetic mean of available daily p95 observations; daily percentiles are not combined into a synthetic overall p95.
