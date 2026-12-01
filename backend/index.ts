import dotenv from 'dotenv';
import { join, resolve } from 'node:path';
import { existsSync } from 'node:fs';
import { createApp } from './server.ts';
import { createCloudinaryUploader } from './cloudinary.ts';
import { readLocalContent } from './content-store.ts';
import { openMongoContentStore } from './mongo-content-store.ts';

dotenv.config({ path: resolve(import.meta.dirname, '.env'), quiet: true });
const port = Number(process.env.PSS_PORT ?? 3001);
const host = process.env.PSS_HOST ?? '127.0.0.1';
const directory = resolve(import.meta.dirname, process.env.PSS_DATA_DIR ?? 'data');
const migrateOnly = process.argv.includes('--migrate-content');
const uri = process.env.MONGODB_URI?.trim();
if (migrateOnly && !uri) throw new Error('Set MONGODB_URI before importing content.');
if (migrateOnly && !existsSync(join(directory, 'content.json'))) {
  throw new Error('Put content.json in the backend data directory before importing it.');
}
const mongo = uri ? await openMongoContentStore(
  uri, process.env.MONGODB_DATABASE?.trim() || 'pss_school', () => readLocalContent(directory),
).catch((error: unknown) => {
  const name = error instanceof Error ? error.name : 'UnknownError';
  throw new Error('MongoDB content storage could not be initialized (' + name + ').');
}) : undefined;

if (migrateOnly && mongo) {
  try {
    const content = await mongo.store.read();
    const counts = Object.entries(content).map(([key, entries]) => entries.length + ' ' + key).join(', ');
    const status = mongo.imported ? 'Imported local content into MongoDB' : 'MongoDB already contains published content';
    console.log(status + ' (' + counts + ').');
  } finally {
    await mongo.close();
  }
} else {
  const server = createApp({
    directory,
    email: process.env.PSS_ADMIN_EMAIL ?? '',
    password: process.env.PSS_ADMIN_PASSWORD ?? '',
    secureCookies: process.env.PSS_SECURE_COOKIES === 'true',
    uploadImage: process.env.CLOUDINARY_URL ? createCloudinaryUploader(process.env.CLOUDINARY_URL) : undefined,
    contentStore: mongo?.store,
  }).listen(port, host, () => console.log('PSS content server listening at http://' + host + ':' + port));
  server.once('close', () => { void mongo?.close(); });
}
