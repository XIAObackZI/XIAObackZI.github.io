import type { ProjectEntry, ToolEntry, WritingEntry, NoteEntry } from './content';

export type SearchRecord = {
  type: 'project' | 'tool' | 'writing' | 'note';
  title: string;
  summary: string;
  href: string;
  tags: string[];
};

export function projectToSearchRecord(project: ProjectEntry): SearchRecord {
  return {
    type: 'project',
    title: project.data.title,
    summary: project.data.summary,
    href: `/projects/${project.slug}/`,
    tags: [...project.data.stack, project.data.status, project.data.type]
  };
}

export function toolToSearchRecord(tool: ToolEntry): SearchRecord {
  return {
    type: 'tool',
    title: tool.data.title,
    summary: tool.data.summary,
    href: `/tools/${tool.slug}/`,
    tags: [...tool.data.purpose, ...tool.data.platform, tool.data.status]
  };
}

export function writingToSearchRecord(post: WritingEntry): SearchRecord {
  return {
    type: 'writing',
    title: post.data.title,
    summary: post.data.description,
    href: `/writing/${post.slug}/`,
    tags: post.data.tags
  };
}

export function noteToSearchRecord(note: NoteEntry): SearchRecord {
  return {
    type: 'note',
    title: note.data.title,
    summary: `${note.data.status} note`,
    href: `/notes/#${note.slug}`,
    tags: note.data.tags
  };
}
