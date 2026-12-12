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
  {
    slug: "podcast-clipping-services-compared",
    title: "Podcast Clipping Services Compared",
    description:
      "Five podcast clipping options side by side, from each one's own site: who picks moments, how pricing works, how fast clips arrive and what revisions you get.",
    published: "2026-12-12",
    modified: "2026-12-12",
  },
];

export const POSTS_NEWEST_FIRST = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));
