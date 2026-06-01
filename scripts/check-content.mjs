import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const contentRoot = path.join(root, 'src', 'content');
const errors = [];

function listContentFiles(collection) {
  const dir = path.join(contentRoot, collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => /\.(md|mdx)$/.test(file))
    .map((file) => ({
      collection,
      file,
      slug: file.replace(/\.(md|mdx)$/, ''),
      fullPath: path.join(dir, file),
      text: fs.readFileSync(path.join(dir, file), 'utf8')
    }));
}

function frontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return match?.[1] ?? '';
}

function readScalar(yaml, key) {
  const match = yaml.match(new RegExp(`^${key}:\\s*(.+?)\\s*$`, 'm'));
  return match?.[1]?.replace(/^["']|["']$/g, '');
}

function readList(yaml, key) {
  const match = yaml.match(new RegExp(`^${key}:\\s*\\r?\\n((?:\\s+-\\s+.+\\r?\\n?)+)`, 'm'));
  if (!match) return [];
  return [...match[1].matchAll(/^\s+-\s+(.+?)\s*$/gm)].map((item) =>
    item[1].replace(/^["']|["']$/g, '')
  );
}

function assertKebabSlug(slug, label) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    errors.push(`${label} uses non kebab-case slug: ${slug}`);
  }
}

const projects = listContentFiles('projects');
const tools = listContentFiles('tools');
const writing = listContentFiles('writing');
const notes = listContentFiles('notes');

const projectSlugs = new Set(projects.map((item) => item.slug));
const toolSlugs = new Set(tools.map((item) => item.slug));
const writingSlugs = new Set(writing.map((item) => item.slug));

for (const item of [...projects, ...tools, ...writing, ...notes]) {
  assertKebabSlug(item.slug, `${item.collection}/${item.file}`);
}

for (const project of projects) {
  const yaml = frontmatter(project.text);
  for (const slug of readList(yaml, 'tools')) {
    if (!toolSlugs.has(slug)) {
      errors.push(`projects/${project.file} references unknown tool: ${slug}`);
    }
  }
  for (const slug of readList(yaml, 'writing')) {
    if (!writingSlugs.has(slug)) {
      errors.push(`projects/${project.file} references unknown writing: ${slug}`);
    }
  }
}

for (const tool of tools) {
  const yaml = frontmatter(tool.text);
  const project = readScalar(yaml, 'project');
  if (project && !projectSlugs.has(project)) {
    errors.push(`tools/${tool.file} references unknown project: ${project}`);
  }
}

for (const post of writing) {
  const yaml = frontmatter(post.text);
  const draft = readScalar(yaml, 'draft');
  const publishedAt = readScalar(yaml, 'publishedAt');
  if (draft !== 'true' && !publishedAt) {
    errors.push(`writing/${post.file} is published but missing publishedAt`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log('Content relationships look good.');
