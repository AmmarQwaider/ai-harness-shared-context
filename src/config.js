import path from 'node:path';

/**
 * Load runtime configuration from environment variables with sensible defaults.
 *
 * Environment variables:
 * - PORT: HTTP listening port (default: 3000)
 * - HOST: HTTP listening host (default: "0.0.0.0")
 * - DATA_FILE: Path to JSON storage file (default: "./data/taskflow.json")
 * - NODE_ENV: Runtime environment (default: "development")
 */
export function loadConfig(env = process.env) {
  const port = Number.parseInt(env.PORT ?? '3000', 10);
  if (Number.isNaN(port) || port < 0 || port > 65535) {
    throw new Error(`Invalid PORT value: ${env.PORT}`);
  }

  return {
    serviceName: 'taskflow-mini',
    port,
    host: env.HOST ?? '0.0.0.0',
    dataFile: path.resolve(env.DATA_FILE ?? './data/taskflow.json'),
    nodeEnv: env.NODE_ENV ?? 'development',
  };
}
