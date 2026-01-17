import path from 'path';
import fs from 'fs';

export function getFixturePath(fileName: string): string {
  return path.resolve(__dirname, '../fixtures', fileName);
}

export function createTempFile(content: string, extension = '.txt'): string {
  const tempPath = path.resolve(__dirname, '../fixtures/temp', `temp-${Date.now()}${extension}`);
  fs.mkdirSync(path.dirname(tempPath), { recursive: true });
  fs.writeFileSync(tempPath, content);
  return tempPath;
}