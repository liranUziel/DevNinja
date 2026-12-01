import { sanity } from './sanity';

/** One piece of a rich text body: a paragraph, a heading, a picture or code. */
export type RichTextBlock = {
  _type: string;
  _key: string;
  [field: string]: unknown;
};

export interface ProjectItem {
  id: string; // the slug: /projects/<id>
  title: string;
  category: string;
  tags: string[];
  shortDescription: string;
  thumbnail: string; // the picture's address, or '' when there's none
  thumbnailAlt: string;
  updatedAt: string; // YYYY-MM-DD
  repoUrl: string | null;
  liveUrl: string | null;
  architectureSummary: string | null; // the Overview paragraph
  body: RichTextBlock[];
}

export interface BlogPost {
  id: string; // the slug: /blog/<id>
  title: string;
  topic: string;
  publishedAt: string;
  updatedAt: string; // the update date, or the publish date if none
  excerpt: string;
  thumbnail: string;
  thumbnailAlt: string;
  body: RichTextBlock[];
}

export interface Settings {
  name: string;
  role: string | null;
  location: string | null;
  email: string | null;
  headline: string | null;
  intro: string | null;
  about: string | null;
  tools: string[];
  resumeUrl: string | null;
  socialLinks: { label: string; url: string }[];
}

// One GROQ query for everything. Each { ... } after a filter is a
// projection: it picks fields and renames them to the site's names.
const QUERY = `{
  "settings": *[_type == "settings"][0]{
    name, role, location, email, headline, intro, about,
    "tools": coalesce(tools, []),
    "resumeUrl": resume.asset->url,
    "socialLinks": coalesce(socialLinks[]{label, url}, [])
  },
  "projects": *[_type == "project" && defined(slug.current)]{
    "id": slug.current,
    title,
    category,
    "tags": coalesce(tags, []),
    shortDescription,
    "thumbnail": coalesce(thumbnail.asset->url + "?w=1200&auto=format", ""),
    "thumbnailAlt": coalesce(thumbnail.alt, ""),
    updatedAt,
    repoUrl,
    liveUrl,
    architectureSummary,
    "body": coalesce(body[]{..., _type == "image" => {"url": asset->url + "?w=1440&auto=format"}}, [])
  },
  "posts": *[_type == "post" && defined(slug.current)]{
    "id": slug.current,
    title,
    topic,
    publishedAt,
    "updatedAt": coalesce(updatedAt, publishedAt),
    excerpt,
    "thumbnail": coalesce(thumbnail.asset->url + "?w=1200&auto=format", ""),
    "thumbnailAlt": coalesce(thumbnail.alt, ""),
    "body": coalesce(body[]{..., _type == "image" => {"url": asset->url + "?w=1440&auto=format"}}, [])
  }
}`;

interface Content {
  settings: Settings | null;
  projects: ProjectItem[];
  posts: BlogPost[];
}

// Used until Your details is published.
const NO_SETTINGS: Settings = {
  name: 'Dev Ninja',
  role: null,
  location: null,
  email: null,
  headline: null,
  intro: null,
  about: null,
  tools: [],
  resumeUrl: null,
  socialLinks: [],
};

// The content, kept here after loadContent() fetches it.
let settings: Settings = NO_SETTINGS;
let projects: ProjectItem[] = [];
let posts: BlogPost[] = [];

/** Fetches everything. main.tsx waits for it before drawing the site. */
export async function loadContent() {
  const content = await sanity.fetch<Content>(QUERY);
  settings = content.settings ?? NO_SETTINGS;
  projects = content.projects;
  posts = content.posts;
}

export function getSettings() {
  return settings;
}

export function getProjects() {
  return [...projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getProject(id: string) {
  return projects.find((project) => project.id === id);
}

export function getPosts() {
  return [...posts].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getPost(id: string) {
  return posts.find((post) => post.id === id);
}
