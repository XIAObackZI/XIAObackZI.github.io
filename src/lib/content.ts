import { getCollection, type CollectionEntry } from 'astro:content';
import { sortNewestFirst } from './dates';

export type ProjectEntry = CollectionEntry<'projects'>;
export type ToolEntry = CollectionEntry<'tools'>;
export type WritingEntry = CollectionEntry<'writing'>;
export type NoteEntry = CollectionEntry<'notes'>;

export async function getProjects() {
  const projects = await getCollection('projects');
  return sortNewestFirst(projects);
}

export async function getFeaturedProjects() {
  return (await getProjects()).filter((project) => project.data.featured);
}

export async function getTools() {
  const tools = await getCollection('tools');
  return tools.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export async function getFeaturedTools() {
  return (await getTools()).filter((tool) => tool.data.featured);
}

export async function getPublishedWriting() {
  const writing = await getCollection('writing', ({ data }) => !data.draft);
  return sortNewestFirst(writing);
}

export async function getNotes() {
  const notes = await getCollection('notes');
  return sortNewestFirst(notes);
}
