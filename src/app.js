import crypto from 'node:crypto';
import http from 'node:http';
import { loadConfig } from './config.js';
import { JsonStore } from './store/jsonStore.js';
import { sendError, sendSuccess } from './utils/response.js';

/**
 * Create the TaskFlow Mini HTTP server.
 *
 * @param {object} [options]
 * @param {object} [options.config] - Override runtime config
 * @param {JsonStore} [options.store] - Override storage instance
 * @returns {http.Server}
 */
export function createApp(options = {}) {
  const config = options.config ?? loadConfig();
  const store = options.store ?? new JsonStore(config.dataFile);

  const server = http.createServer(async (req, res) => {
    const requestId = crypto.randomUUID();
    const method = req.method ?? 'GET';
    const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`);
    const pathname = url.pathname;

    try {
      if (method === 'GET' && pathname === '/health') {
        return sendSuccess(
          res,
          200,
          {
            service: config.serviceName,
            uptimeSeconds: Math.floor(process.uptime()),
            storage: 'json-file',
          },
          requestId,
        );
      }

      return sendError(
        res,
        404,
        'NOT_FOUND',
        `Route ${method} ${pathname} not found`,
        null,
        requestId,
      );
    } catch (err) {
      const statusCode = err.statusCode ?? 500;
      const code = err.code ?? 'INTERNAL_ERROR';
      const message = statusCode >= 500 ? 'Internal server error' : err.message;
      return sendError(res, statusCode, code, message, err.details ?? null, requestId);
    }
  });

  server.locals = { config, store };
  return server;
}
