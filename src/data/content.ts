/**
 * @fileoverview The one place pages get the site's content from. Pages call
 * these functions instead of reading the lists in `portfolioData.ts`, so the
 * content can move to a CMS later without changing any page.
 */
import { ABOUT_MASONRY, BLOG_POSTS, PROJECTS } from './portfolioData';
import type { BlogPost, MasonryBlock, ProjectItem } from './portfolioData';

export type { BlogPost, MasonryBlock, ProjectItem };

/** All projects, most recently updated first. */
export function getProjects() {
  const sortedProjects = [...PROJECTS].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
  return sortedProjects;
}

/**
 * Finds a project by its id, the last part of its `/projects/<id>` address.
 *
 * @returns The project, or `undefined` if no project has that id.
 */
export function getProject(id: string) {
  return PROJECTS.find((project) => project.id === id);
}

/** All blog posts, most recently updated first. */
export function getPosts() {
  const sortedBlogs = [...BLOG_POSTS].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt),
  );
  return sortedBlogs;
}

/**
 * Finds a blog post by its id, the last part of its `/blog/<id>` address.
 *
 * @returns The post, or `undefined` if no post has that id.
 */
export function getPost(id: string) {
  return BLOG_POSTS.find((post) => post.id === id);
}

/** The About page grid's blocks, in display order. */
export function getAboutBlocks() {
  return ABOUT_MASONRY;
}
