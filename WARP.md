# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Commands you’ll use

- Start the full demo (serves both the HTML page and API on http://localhost:8000):
  - `deno run --allow-net index.ts`
  - With auto-reload: `deno run --allow-net --watch index.ts`
- API-only server (only `/api/slow-endpoint`):
  - `deno run --allow-net server.ts`
- Lint and format:
  - `deno lint`
  - `deno fmt`
- Type check:
  - `deno check index.ts server.ts`
- Tests (when added):
  - Run all: `deno test`
  - Single file: `deno test path/to/file.test.ts`
  - By name: `deno test --filter "partial test name"`
- Manual endpoint test:
  - `curl http://localhost:8000/api/slow-endpoint`

## Architecture and structure (big picture)

- Runtime: Deno (TypeScript). No Node tooling, package.json, or bundler.
- Endpoints and behavior:
  - `/` (and `/index.html`) — served only by `index.ts`. Responds with an inline HTML page containing an htmx-powered button and a spinner using the `htmx-indicator` class.
  - `/api/slow-endpoint` — responds after a 2s delay with an HTML snippet; used to demonstrate htmx request indicators.
- Files and responsibilities:
  - `index.ts` — self-contained demo server. Uses `Deno.serve` on port 8000, serves the inline HTML for `/`, and implements `/api/slow-endpoint` (the 2s delay simulates latency). Recommended for local development because page and API share the same origin.
  - `server.ts` — API-only variant exposing just `/api/slow-endpoint` on port 8000. Use this if the HTML is hosted elsewhere (you’d typically add CORS and/or a reverse proxy in a real deployment).
  - `index.html` — a standalone static copy of the demo page that fetches `/api/slow-endpoint` using htmx (`hx-get`, `hx-target`). The spinner element has class `htmx-indicator` and becomes visible while requests are in flight via htmx’s CSS hooks.
- Frontend details:
  - htmx is loaded from CDN (`https://unpkg.com/htmx.org@2.0.4`). No build step; styles and markup are inline.
- Operational notes:
  - Port is fixed at 8000 in both servers. If you serve `index.html` from a different origin (e.g., a static file server on another port), you’ll need CORS headers on the API; the included `server.ts` does not set CORS.
