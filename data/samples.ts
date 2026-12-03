// Real work shown in the "Recent work" section (right after the hero).
// The section stays hidden until this list has at least one item.
//
// Put files in /public/work/ and reference them like "/work/acme-ep12.mp4".
// - videoUrl:    the edited vertical clip (9:16, ideally under ~8 MB, H.264 MP4)
// - posterUrl:   a still image shown before playback (9:16 JPG/WebP)
// - rawVideoUrl: optional raw source clip, enables the Before/After toggle
//
// Example:
// {
//   title: "Why most SaaS onboarding fails",
//   source: "The Growth Podcast, Ep. 42",
//   videoUrl: "/work/growth-ep42.mp4",
//   posterUrl: "/work/growth-ep42.jpg",
//   rawVideoUrl: "/work/growth-ep42-raw.mp4",
// },

export type Sample = {
  /** What the clip does, e.g. "Turns a pricing story into a 40s YouTube Shorts hook" */
  title: string;
  /** Podcast or source name */
  source: string;
  videoUrl: string;
  posterUrl: string;
  rawVideoUrl?: string;
};

// TODO: add 3 to 6 real samples.
export const SAMPLES: Sample[] = [];
