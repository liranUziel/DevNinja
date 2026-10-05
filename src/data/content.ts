import { ABOUT_MASONRY, BLOG_POSTS, PROJECTS } from './portfolioData';
import type { BlogPost, MasonryBlock, ProjectItem } from './portfolioData';

export type { BlogPost, MasonryBlock, ProjectItem };

export function getProjects() {
    const sortedProjects = [...PROJECTS].sort((a, b) =>
        b.updatedAt.localeCompare(a.updatedAt)
    );
    return sortedProjects;
}
export function getProject(id: string) {
    return PROJECTS.find(project => project.id === id);
}
export function getPosts() {
    const sortedBlogs = [...BLOG_POSTS].sort((a, b) =>
        b.updatedAt.localeCompare(a.updatedAt)
    );
    return sortedBlogs;
}
export function getPost(id: string) {
    return BLOG_POSTS.find(post => post.id === id);
}
export function getAboutBlocks() {
    return ABOUT_MASONRY;
}

