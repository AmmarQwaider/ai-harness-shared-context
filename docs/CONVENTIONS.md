# TaskFlow Mini — Core Conventions (US-001)

These conventions apply to all TaskFlow Mini endpoints (`US-001` through `US-004`).

## 1. Runtime & Dependencies
- **Runtime:** Node.js `>=20.0.0` (ESM, `"type": "module"`).
- **HTTP:** Built-in `node:http` (zero external runtime dependencies).
- **Tests:** Built-in `node:test` + `node:assert/strict` (`npm test`).

## 2. Environment Variables & Port
- `PORT`: `3000` (default)
- `HOST`: `0.0.0.0` (default)
- `DATA_FILE`: `./data/taskflow.json` (default)
- `NODE_ENV`: `development` (default)

## 3. Standard JSON Success Envelope
```json
{
  "status": "ok",
  "data": {},
  "meta": {
    "timestamp": "2026-12-03T11:50:00.000Z",
    "requestId": "<uuid>"
  }
}
```

## 4. Standard JSON Error Envelope
```json
{
  "status": "error",
  "error": {
    "code": "NOT_FOUND",
    "message": "Human-readable error message",
    "details": null
  },
  "meta": {
    "timestamp": "2026-12-03T11:50:00.000Z",
    "requestId": "<uuid>"
  }
}
```

Standard error codes:
- `BAD_REQUEST` (400)
- `VALIDATION_ERROR` (400)
- `NOT_FOUND` (404)
- `CONFLICT` (409)
- `INTERNAL_ERROR` (500)

## 5. Storage
- **Mechanism:** JSON file store (`src/store/jsonStore.js`) backed by `DATA_FILE` (`./data/taskflow.json`).
- **Root schema:** `{ "tasks": [], "activities": [] }`.
