// Client quotes for the testimonials section. The section is hidden when this list is empty.
// Only use words the client has approved.

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  /** Optional result shown above the quote, e.g. "0 to 2.4K subscribers in under 4 months" */
  result?: string;
};

// TODO: confirm Motive has approved this exact wording, and add B2B client quotes as you get them.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "We went from zero to 2.4K subscribers in under four months. Clipmate made it feel easy.",
    name: "Motive",
    role: "YouTube creator, MotiveTwin",
    result: "0 to 2.4K subscribers in under 4 months",
  },
  {
    quote: "Fast, always on time, and every clip looked like us. Honestly the easiest part of running the channel.",
    name: "Motive",
    role: "YouTube creator, MotiveTwin",
  },
];
