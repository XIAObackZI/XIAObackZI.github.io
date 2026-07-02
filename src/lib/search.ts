import type { ProjectEntry, ToolEntry, WritingEntry, NoteEntry } from './content';
import { getNoteStatusLabel } from './labels';

export type SearchRecord = {
  type: 'project' | 'tool' | 'writing' | 'note';
  title: string;
  titleZh?: string;
  summary: string;
  summaryZh?: string;
  href: string;
  tags: string[];
};

export function projectToSearchRecord(project: ProjectEntry): SearchRecord {
  return {
    type: 'project',
    title: project.data.title,
    titleZh: project.data.titleZh,
    summary: project.data.summary,
    summaryZh: project.data.summaryZh,
    href: `/projects/${project.slug}/`,
    tags: [...project.data.stack, project.data.status, project.data.type]
  };
}

export function toolToSearchRecord(tool: ToolEntry): SearchRecord {
  return {
    type: 'tool',
    title: tool.data.title,
    titleZh: tool.data.titleZh,
    summary: tool.data.summary,
    summaryZh: tool.data.summaryZh,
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
    titleZh: note.data.titleZh,
    summary: `${note.data.status} note`,
    summaryZh: `${getNoteStatusLabel(note.data.status).zh}笔记`,
    href: `/notes/#${note.slug}`,
    tags: note.data.tags
  };
}
