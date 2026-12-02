// Client quotes for the testimonials section. The section is hidden when this list is empty.
// Only use words the client has approved.

export type Testimonial = {
  quote: string;
  /** Exact part of `quote` to mark with a yellow highlight. */
  highlight?: string;
  name: string;
  role: string;
  /** Optional photo path in /public, e.g. "/clients/motive.webp" */
  photo?: string;
  /** Optional result shown above the quote, e.g. "0 to 2.4K subscribers in under 4 months" */
  result?: string;
};

// TODO: confirm Motive and Mehrab H have approved this exact wording.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Clipmate took our channel from zero to 2.4K subscribers in under four months. One Short they cut passed 2.4 million views. Fast, always on time, and every clip looked like us.",
    highlight: "from zero to 2.4K subscribers in under four months",
    name: "Motive",
    photo: "/clients/motive.webp",
    role: "YouTube creator, MotiveTwin",
    result: "0 to 2.4K subscribers in under 4 months",
  },
  {
    quote:
      "I sent one long episode and got back clips I actually wanted to post. They found moments I would have skipped, and the edits arrived before I expected.",
    highlight: "clips I actually wanted to post",
    name: "Mehrab H",
    photo: "/clients/mehrab.webp",
    role: "Founder, Seomode",
  },
];
