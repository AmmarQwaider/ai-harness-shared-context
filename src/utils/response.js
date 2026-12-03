import crypto from 'node:crypto';

/**
 * Build standard metadata included in every API response.
 */
function buildMeta(requestId) {
  return {
    timestamp: new Date().toISOString(),
    requestId: requestId ?? crypto.randomUUID(),
  };
}

/**
 * Send a standardized JSON success response.
 *
 * Envelope:
 * {
 *   "status": "ok",
 *   "data": <payload>,
 *   "meta": { "timestamp": "<ISO-8601>", "requestId": "<uuid>" }
 * }
 */
export function sendSuccess(res, statusCode, data, requestId) {
  const payload = {
    status: 'ok',
    data,
    meta: buildMeta(requestId),
  };
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

/**
 * Send a standardized JSON error response.
 *
 * Envelope:
 * {
 *   "status": "error",
 *   "error": { "code": "<ERROR_CODE>", "message": "<human message>", "details": <any|null> },
 *   "meta": { "timestamp": "<ISO-8601>", "requestId": "<uuid>" }
 * }
 */
export function sendError(res, statusCode, code, message, details = null, requestId) {
  const payload = {
    status: 'error',
    error: {
      code,
      message,
      details,
    },
    meta: buildMeta(requestId),
  };
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

/**
 * Parse a JSON request body safely. Rejects with an error tagged with statusCode 400 on invalid JSON.
 */
export async function parseJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  if (!raw) {
    return {};
  }
  try {
    return JSON.parse(raw);
  } catch {
    const err = new Error('Invalid JSON request body');
    err.statusCode = 400;
    err.code = 'BAD_REQUEST';
    throw err;
  }
}
