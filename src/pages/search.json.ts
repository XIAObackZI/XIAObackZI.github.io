import type { APIRoute } from 'astro';
import { getNotes, getProjects, getPublishedWriting, getTools } from '../lib/content';
import {
  noteToSearchRecord,
  projectToSearchRecord,
  toolToSearchRecord,
  writingToSearchRecord
} from '../lib/search';

export const GET: APIRoute = async () => {
  const [projects, tools, writing, notes] = await Promise.all([
    getProjects(),
    getTools(),
    getPublishedWriting(),
    getNotes()
  ]);

  const records = [
    ...projects.map(projectToSearchRecord),
    ...tools.map(toolToSearchRecord),
    ...writing.map(writingToSearchRecord),
    ...notes.map(noteToSearchRecord)
  ];

  return new Response(JSON.stringify(records, null, 2), {
    headers: {
      'content-type': 'application/json; charset=utf-8'
    }
  });
};
