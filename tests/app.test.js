const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../src/index');

test('GET /health responde 200 OK', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.deepEqual(body, { status: 'healthy' });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('GET / devuelve estado ok sin cabecera x-powered-by', async () => {
  const server = app.listen(0);
  const { port } = server.address();

  try {
    const res = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('x-powered-by'), null);
    const body = await res.json();
    assert.equal(body.status, 'ok');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
