'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('./server');

async function withServer(fn) {
  const server = createServer({ version: 'test-v1' }).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  try {
    await fn(`http://127.0.0.1:${server.address().port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('students API returns three sample students', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/api/students`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.length, 3);
    assert.equal(body.data[0].id, 'SV001');
  });
});

test('health endpoint reports the running API version', async () => {
  await withServer(async (baseUrl) => {
    const body = await (await fetch(`${baseUrl}/api/health`)).json();
    assert.equal(body.status, 'OK');
    assert.equal(body.service, 'student-api');
    assert.equal(body.version, 'test-v1');
  });
});

test('unknown API route returns 404', async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/missing`);
    assert.equal(response.status, 404);
  });
});
