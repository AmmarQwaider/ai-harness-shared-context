import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config.js';
import { JsonStore } from '../src/store/jsonStore.js';

describe('US-001: Project Setup & Core Conventions', () => {
  let tmpDir;
  let store;
  let server;
  let baseUrl;

  beforeEach(async () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'taskflow-test-'));
    const dataFile = path.join(tmpDir, 'taskflow.json');
    const config = loadConfig({ PORT: '0', DATA_FILE: dataFile, NODE_ENV: 'test' });
    store = new JsonStore(dataFile);
    server = createApp({ config, store });

    await new Promise((resolve) => {
      server.listen(0, '127.0.0.1', resolve);
    });
    const addr = server.address();
    baseUrl = `http://127.0.0.1:${addr.port}`;
  });

  afterEach(async () => {
    await new Promise((resolve) => server.close(resolve));
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('GET /health returns 200 with standard success envelope', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') ?? '', /application\/json/);

    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.equal(body.data.service, 'taskflow-mini');
    assert.equal(body.data.storage, 'json-file');
    assert.equal(typeof body.data.uptimeSeconds, 'number');
    assert.ok(body.meta.timestamp);
    assert.ok(body.meta.requestId);
  });

  it('Unknown route returns 404 with standard error envelope', async () => {
    const res = await fetch(`${baseUrl}/non-existent`);
    assert.equal(res.status, 404);

    const body = await res.json();
    assert.equal(body.status, 'error');
    assert.equal(body.error.code, 'NOT_FOUND');
    assert.match(body.error.message, /GET \/non-existent/);
    assert.equal(body.error.details, null);
    assert.ok(body.meta.timestamp);
    assert.ok(body.meta.requestId);
  });

  it('JsonStore initializes and persists tasks and activities', () => {
    const initial = store.read();
    assert.deepEqual(initial, { tasks: [], activities: [] });

    store.write({
      tasks: [{ id: 't1', title: 'Sample' }],
      activities: [{ id: 'a1', action: 'CREATED' }],
    });
    const updated = store.read();
    assert.equal(updated.tasks.length, 1);
    assert.equal(updated.activities.length, 1);

    store.reset();
    assert.deepEqual(store.read(), { tasks: [], activities: [] });
  });
});
