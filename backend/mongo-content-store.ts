import { MongoClient } from 'mongodb';
import type { Content } from '../frontend/src/services/school-content-types.ts';
import type { ContentStore } from './content-store.ts';

interface ContentDocument {
  _id: string;
  revision: number;
  content: Content;
}

export async function openMongoContentStore(uri: string, database: string, loadInitial: () => Content) {
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 10_000 });
  const collection = client.db(database).collection<ContentDocument>('site_content');
  const _id = 'published';
  async function readDocument() {
    const document = await collection.findOne({ _id });
    if (!document) throw new Error('Published school content is missing from MongoDB.');
    return document;
  }

  try {
    let imported = false;
    if (!await collection.findOne({ _id }, { projection: { _id: 1 } })) {
      const result = await collection.updateOne({ _id }, {
        $setOnInsert: { revision: 0, content: loadInitial() },
      }, { upsert: true });
      imported = result.upsertedCount === 1;
    }
    const store: ContentStore = {
      async read() { return (await readDocument()).content; },
      async update(change) {
        for (let attempt = 0; attempt < 8; attempt++) {
          const { content, revision } = await readDocument();
          const next = change(content);
          if (!next) return false;
          if (next === content) return true;
          const result = await collection.updateOne({ _id, revision }, {
            $set: { content: next }, $inc: { revision: 1 },
          });
          if (result.matchedCount === 1) return true;
        }
        throw new Error('School content changed concurrently. Try saving again.');
      },
    };
    return { store, imported, close: () => client.close() };
  } catch (error) {
    await client.close();
    throw error;
  }
}
