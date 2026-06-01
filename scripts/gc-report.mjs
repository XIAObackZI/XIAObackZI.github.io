import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const report = [];

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'dist', '.astro'].includes(entry.name)) continue;
      files.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      files.push(fullPath);
    }
  }
  return files;
}

const sourceFiles = walkFiles(path.join(root, 'src'))
  .concat(walkFiles(path.join(root, 'docs')))
  .filter((file) => /\.(astro|ts|js|md|mdx|css|json)$/.test(file));

const sourceText = sourceFiles.map((file) => fs.readFileSync(file, 'utf8')).join('\n');

for (const asset of walkFiles(path.join(root, 'public'))) {
  const relative = path.relative(path.join(root, 'public'), asset).replaceAll(path.sep, '/');
  if (!sourceText.includes(relative)) {
    report.push(`Possibly orphan asset: public/${relative}`);
  }
}

const now = Date.now();
const ninetyDays = 90 * 24 * 60 * 60 * 1000;
for (const file of walkFiles(path.join(root, 'src', 'content', 'writing'))) {
  const text = fs.readFileSync(file, 'utf8');
  if (!text.includes('draft: true')) continue;
  const stat = fs.statSync(file);
  if (now - stat.mtimeMs > ninetyDays) {
    report.push(`Draft older than 90 days: ${path.relative(root, file)}`);
  }
}

const tagCounts = new Map();
for (const file of walkFiles(path.join(root, 'src', 'content'))) {
  if (!/\.(md|mdx)$/.test(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  for (const match of text.matchAll(/^\s+-\s+([a-z0-9]+(?:-[a-z0-9]+)*)\s*$/gm)) {
    const tag = match[1];
    tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
  }
}

for (const [tag] of tagCounts) {
  const normalized = tag.toLowerCase();
  if (tag !== normalized) {
    report.push(`Non-normalized tag candidate: ${tag}`);
  }
}

if (report.length === 0) {
  console.log('GC report is clean.');
} else {
  console.log(report.join('\n'));
}
