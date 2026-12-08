// Fails if any internal link, image or asset in dist/ points to a file that doesn't exist.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const SITE = 'https://nimeshpoudel.com.np';
const files = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : p.endsWith('.html') ? [p] : [];
  });

const resolve = (url) => {
  const clean = decodeURIComponent(url.split('#')[0].split('?')[0]);
  if (!clean) return true;
  const p = join(DIST, clean);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};

const broken = [];
let checked = 0;
for (const file of files(DIST)) {
  const html = readFileSync(file, 'utf8');
  for (const [, attr, raw] of html.matchAll(/\s(href|src|content)="([^"]+)"/g)) {
    let url = raw;
    if (attr === 'content' && !url.startsWith(SITE)) continue;
    if (url.startsWith(SITE)) url = url.slice(SITE.length) || '/';
    if (!url.startsWith('/') || url.startsWith('//')) continue;
    checked++;
    if (!resolve(url)) broken.push(`${file}: ${raw}`);
  }
}
console.log(`Checked ${checked} internal links across ${files(DIST).length} pages.`);
if (broken.length) {
  console.error(`Broken links:\n${[...new Set(broken)].join('\n')}`);
  process.exit(1);
}
