# Treasure Hunter Assessment

This implementation solves the assessment using `React + Redux Toolkit` on the frontend and `Node.js + Express` on the backend, while following a more production-style structure than a quick prototype.

## Why This Approach

- The brief explicitly allowed technology alternatives to Java, so the backend is implemented with `Node.js + Express` while preserving the required REST API behavior.
- The server owns all game state and treasure placement so the client never receives hidden treasure data before reveal time.
- The browser stores only the session ID, which lets the same player resume after restart while keeping the backend as the source of truth.
- The codebase is intentionally split into layers so domain rules, HTTP concerns, storage concerns, and UI state management are separated.

## Architecture

### Backend

- `server/src/config/` runtime configuration
- `server/src/controllers/` HTTP-to-service adapters
- `server/src/domain/` board constants and reveal logic
- `server/src/errors/` application error model
- `server/src/middleware/` request context, async handling, and error handling
- `server/src/repositories/` in-memory persistence abstraction
- `server/src/routes/` API route registration
- `server/src/serializers/` outward-facing response shaping
- `server/src/services/` game orchestration and business flow
- `server/test/` API and domain tests

### Frontend

- `client/src/app/` store and app hooks
- `client/src/components/` UI composition
- `client/src/config/` runtime client config
- `client/src/features/` Redux state, thunks, and selectors
- `client/src/lib/` shared HTTP client
- `client/src/services/` API service layer
- `client/src/test/` UI tests

## Functional Coverage

- 5x5 board
- 3 hidden treasures generated on the backend
- Up to 3 positions revealed per turn
- One server request per turn for reveal resolution
- Treasure hit or nearest-treasure Manhattan proximity returned for each revealed cell
- Revealed cells persist for the rest of the session
- Score equals number of turns used to find all 3 treasures
- Top 10 scores shown after completion
- Session resume after browser restart via saved session ID
- In-memory backend storage only, as requested

## API Contract

Endpoints:

- `POST /api/games`
- `GET /api/games/:id`
- `POST /api/games/:id/reveal`
- `GET /api/leaderboard`
- `GET /api/health`

Response style:

- Success responses return `{ data: ... }`
- Error responses return `{ error: { message, details? } }`

## Tradeoffs

- Persistence is intentionally in-memory to match the assessment requirement; restarting the backend clears sessions and leaderboard entries.
- A repository abstraction is still used even with in-memory storage so moving to Redis or a database later would be low-friction.
- Validation is lightweight and explicit instead of introducing a schema library, which keeps the assessment easy to review.

## Requirements

- Node.js 20+

## Install

From the repository root:

```bash
npm run install:all
```

## Run

Start the backend:

```bash
npm run dev:server
```

Start the frontend in a second terminal:

```bash
npm run dev:client
```

Open `http://localhost:5173`.

## Environment

Optional backend environment variables:

- `PORT`
- `CLIENT_ORIGIN`
- `NODE_ENV`

Optional frontend environment variables:

- `VITE_API_BASE_URL`
- `VITE_SESSION_STORAGE_KEY`

## Testing

Backend:

```bash
npm run test:server
```

Frontend:

```bash
npm run test:client
```

Production build:

```bash
npm run build:client
```

Current automated coverage includes:

- backend domain tests for core game rules
- backend API tests for create, reveal, resume, validation, and leaderboard flow
- frontend component test for player setup submission behavior

## Submission Notes

- The design is intentionally clean but not overly elaborate because the document says graphical design will not be evaluated.
- The stronger focus here is correctness, separation of concerns, maintainability, and clear tradeoff communication.
