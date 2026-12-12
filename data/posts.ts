// Blog posts, newest first. Each post lives at app/blog/<slug>/page.tsx.
// Keep `published` and `modified` in step with the PUBLISHED and MODIFIED constants on the page.

export type Post = {
  slug: string;
  title: string;
  description: string;
  published: string;
  modified: string;
};

export const POSTS: Post[] = [
];

export const POSTS_NEWEST_FIRST = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));
