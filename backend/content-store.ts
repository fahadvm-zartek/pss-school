import { existsSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Content } from '../frontend/src/services/school-content-types.ts';
import { initialContent } from './seed.ts';

export interface ContentStore {
  read(): Promise<Content>;
  update(change: (current: Content) => Content | undefined): Promise<boolean>;
}

export function readLocalContent(directory: string): Content {
  const path = join(directory, 'content.json');
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : initialContent;
}

export function createFileContentStore(directory: string): ContentStore {
  const path = join(directory, 'content.json');
  let content = readLocalContent(directory);
  return {
    async read() { return content; },
    async update(change) {
      const next = change(content);
      if (!next) return false;
      if (next === content) return true;
      const temporary = path + '.tmp';
      try {
        writeFileSync(temporary, JSON.stringify(next, null, 2));
        renameSync(temporary, path);
      } finally {
        rmSync(temporary, { force: true });
      }
      content = next;
      return true;
    },
  };
}
