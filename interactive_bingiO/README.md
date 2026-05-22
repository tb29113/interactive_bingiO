# iO Standup Bingo

A multiplayer 3x3 bingo app for Monday standup meetings.

## Features

- Landing page with name input
- Random personal 3x3 card generation
- Center square is always the iO logo and counts as a free square
- Click-to-mark bingo squares
- Server-side bingo validation
- Winner confirmation and status page
- Daily game persistence with automatic cleanup of older games
- Vercel-ready Next.js app

## Persistence

The app uses Vercel KV when these environment variables are present:

```bash
KV_REST_API_URL=
KV_REST_API_TOKEN=
```

Without those variables, it falls back to in-memory storage for local development. In-memory data resets when the dev server restarts.

### KV data shape

Games are stored as a single JSON value per day:

```text
io-standup-bingo:game:YYYY-MM-DD
```

The value contains:

- `date`
- `players` keyed by player id
- each player's `card`, `marked` squares, and winner state
- `winners`
- `createdAt` and `updatedAt`

Every API call cleans up keys that are not for today's Europe/Brussels date.

## Bingo items

The predefined item list lives in:

```text
lib/bingo-items.ts
```

Edit that file to add, remove, or tune standup bingo items.

## Local setup

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Vercel setup

1. Push the project to a Git repository.
2. Create a Vercel project from the repository.
3. In Vercel, create a KV database.
4. Connect the KV database to the project or copy the KV environment variables into the project settings.
5. Deploy.

No custom database migration is required for KV.

## Manual items

- The center square uses a CSS-rendered iO mark. If you need the official logo artwork, add it under `public/` and replace the logo rendering in `app/game/[playerId]/page.tsx`.
- Deployment must be triggered from your Vercel account or CLI.
