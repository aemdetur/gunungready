import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Update mountains.ts
const mountainsFile = path.resolve(__dirname, '../src/data/mountains.ts');
let content = fs.readFileSync(mountainsFile, 'utf8');

// Pattern: find `id: 'xxx',` and then the nearest `image: '/src/assets/images/...'`
content = content.replace(/(id:\s*'([a-zA-Z0-9_-]+)'[\s\S]*?image:\s*)'\/src\/assets\/images\/[^']+'/g, (match, prefix, id) => {
  return `${prefix}'/images/mountains/${id}.svg'`;
});

fs.writeFileSync(mountainsFile, content, 'utf8');
console.log('Successfully updated mountains.ts image paths to /images/mountains/<id>.svg');

// Update tektokMountains.ts
const tektokFile = path.resolve(__dirname, '../src/data/tektokMountains.ts');
let tektokContent = fs.readFileSync(tektokFile, 'utf8');

tektokContent = tektokContent.replace(/(id:\s*'([a-zA-Z0-9_-]+)'[\s\S]*?image:\s*)'\/src\/assets\/images\/[^']+'/g, (match, prefix, id) => {
  return `${prefix}'/images/mountains/${id}.svg'`;
});

fs.writeFileSync(tektokFile, tektokContent, 'utf8');
console.log('Successfully updated tektokMountains.ts image paths to /images/mountains/<id>.svg');
