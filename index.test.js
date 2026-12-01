import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { app } from './index.js';

describe('GET /', () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it('returns 200 and Hello youtube', async () => {
    const res = await fetch(`${baseUrl}/`);
    const body = await res.text();

    assert.equal(res.status, 200);
    assert.equal(body, '<h1>Hello youtube</h1>');
  });
});
