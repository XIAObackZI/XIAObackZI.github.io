import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const markdownFiles = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
    } else if (entry.isFile() && /\.(md|mdx)$/.test(entry.name)) {
      markdownFiles.push(fullPath);
    }
  }
}

function stripCodeFences(text) {
  return text.replace(/```[\s\S]*?```/g, '');
}

walk(path.join(root, 'docs'));
walk(path.join(root, 'src', 'content'));

for (const file of markdownFiles) {
  const text = stripCodeFences(fs.readFileSync(file, 'utf8'));
  for (const match of text.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
    const href = match[1];
    if (/^(https?:|mailto:|#)/.test(href)) continue;

    const cleanHref = href.split('#')[0];
    if (!cleanHref) continue;

    const target = path.resolve(path.dirname(file), cleanHref);
    if (!fs.existsSync(target)) {
      errors.push(`${path.relative(root, file)} links to missing file: ${href}`);
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('Internal documentation links look good.');
