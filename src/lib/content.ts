/**
 * The only module that queries content collections. Pages ask for "published
 * posts" or "the featured project" and never repeat the draft or sort rules.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'writing'>;

/** Drafts are visible while writing (`astro dev`) and never shipped. */
const isPublished = (entry: { data: { draft: boolean } }): boolean =>
  import.meta.env.DEV || !entry.data.draft;

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects', isPublished);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** The home page features exactly one project; anything else fails the build. */
export async function getFeaturedProject(): Promise<Project> {
  const featured = (await getProjects()).filter((project) => project.data.featured);
  const [project] = featured;
  if (featured.length !== 1 || !project) {
    throw new Error(
      `Expected exactly one project with "featured: true", found ${featured.length}.`,
    );
  }
  return project;
}

/**
 * Writing is linked (nav, footer, feed discovery) only once a post is published,
 * so an empty section never shows. Drafts count in `astro dev`, so it shows there.
 */
export async function hasWriting(): Promise<boolean> {
  return (await getPosts()).length > 0;
}

/** Published posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('writing', isPublished);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
