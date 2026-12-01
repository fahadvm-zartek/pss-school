import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { test } from 'node:test';
import { createApp } from './server.ts';
import { initialContent } from './seed.ts';

const email = 'admin@example.com';

test('authenticated uploads return the configured image storage URL', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'pss-upload-'));
  const password = 'local-test-password';
  const image = 'https://res.cloudinary.com/school/image/upload/photo.jpg';
  const bytes = Buffer.from([255, 216, 255]);
  const server = createApp({ directory, email, password, uploadImage: async (file: Buffer) => {
    assert.deepEqual(file, bytes);
    return image;
  } }).listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const base = 'http://127.0.0.1:' + (server.address() as { port: number }).port;
    const login = await fetch(base + '/api/admin/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }),
    });
    const cookie = login.headers.get('set-cookie')!.split(';')[0];
    const uploaded = await fetch(base + '/api/admin/images', {
      method: 'POST', headers: { 'Content-Type': 'image/jpeg', Cookie: cookie }, body: new Uint8Array(bytes),
    });
    assert.equal(uploaded.status, 201);
    assert.deepEqual(await uploaded.json(), { image });
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await rm(directory, { recursive: true, force: true });
  }
});

test('authenticated editing persists and is reflected in the public content feed', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'pss-content-'));
  const password = 'local-test-password';
  const server = createApp({ directory, email, password }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + (server.address() as { port: number }).port;
  const post = (path: string, data: unknown, cookie?: string, method = 'POST') => fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) },
    body: JSON.stringify(data),
  });
  try {
    const initial = await (await fetch(base + '/api/content')).json();
    assert.ok(initial.stories.length && initial.gallery.length && initial.notices.length && initial.calendar.length);
    const photo = { title: 'New school photo', image: '/assets/images/journal-sports.jpg' };
    assert.equal((await post('/api/admin/gallery', photo)).status, 401);
    assert.equal((await post('/api/admin/login', { password })).status, 401);
    assert.equal((await post('/api/admin/login', { email: 'other@example.com', password })).status, 401);
    assert.equal((await post('/api/admin/login', { email, password: 'wrong-password' })).status, 401);
    const login = await post('/api/admin/login', { email: email.toUpperCase(), password });
    assert.equal(login.status, 204);
    const cookie = login.headers.get('set-cookie')!.split(';')[0];
    assert.equal((await post('/api/admin/gallery', { ...photo, image: 'javascript:alert(1)' }, cookie)).status, 400);
    const created = await post('/api/admin/gallery', photo, cookie);
    assert.equal(created.status, 201);
    const { id } = await created.json();
    assert.equal((await post('/api/admin/gallery/' + id, { ...photo, title: 'Updated photo' }, cookie, 'PUT')).status, 200);
    const saved = await (await fetch(base + '/api/content')).json();
    assert.equal(saved.gallery.find((item: { id: string }) => item.id === id).title, 'Updated photo');
    const reopened = createApp({ directory, email, password }).listen(0, '127.0.0.1');
    await once(reopened, 'listening');
    try {
      const persisted = await (await fetch('http://127.0.0.1:' + (reopened.address() as { port: number }).port + '/api/content')).json();
      assert.deepEqual(persisted, saved);
    } finally {
      reopened.close();
    }
    assert.equal((await post('/api/admin/gallery/' + id, {}, cookie, 'DELETE')).status, 204);
    const final = await (await fetch(base + '/api/content')).json();
    assert.deepEqual(final.gallery, initial.gallery);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await rm(directory, { recursive: true, force: true });
  }
});

test('the public feed reads from the configured content store', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'pss-store-'));
  const content = { ...initialContent, gallery: [] };
  const server = createApp({ directory, email, password: 'local-test-password', contentStore: {
    read: async () => content,
    update: async () => true,
  } }).listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const { port } = server.address() as { port: number };
    const response = await fetch(`http://127.0.0.1:${port}/api/content`);
    assert.deepEqual(await response.json(), content);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
    await rm(directory, { recursive: true, force: true });
  }
});
