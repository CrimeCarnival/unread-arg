import { cp, mkdir, readdir, rm, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = path.join(root, '1.0');
const output = path.join(root, 'dist');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const entry of ['index.html', 'media-review.html', 'css', 'js', 'assets']) {
  await cp(path.join(source, entry), path.join(output, entry), {
    recursive: true,
    filter: file => !path.basename(file).startsWith('.') && !file.endsWith('.json'),
  });
}
async function inspect(dir) {
  let files = 0;
  for (const item of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, item.name);
    if (item.isDirectory()) files += await inspect(file);
    else {
      if (!/\.(html|css|js|png|mp3)$/.test(item.name)) throw new Error(`Unexpected public file: ${file}`);
      if ((await stat(file)).size === 0) throw new Error(`Empty public file: ${file}`);
      files++;
    }
  }
  return files;
}
console.log(`Prepared ${await inspect(output)} public files in dist/`);

