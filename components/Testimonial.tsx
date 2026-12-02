import { CLIENT } from "@/lib/testimonials";

function Author({ small = false }: { small?: boolean }) {
  return (
    <div className="t-author">
      <span className={`t-avatar${small ? " t-avatar-sm" : ""}`} aria-hidden="true">{CLIENT.initial}</span>
      <span>
        <b>{CLIENT.name}</b>
        <small>{CLIENT.role}</small>
      </span>
    </div>
  );
}

/** A client quote. `inline` is a compact one-line version for tight spots. */
export function Testimonial({ quote, variant = "card" }: { quote: string; variant?: "card" | "inline" }) {
  if (variant === "inline") {
    return (
      <figure className="t-inline">
        <blockquote>&ldquo;{quote}&rdquo;</blockquote>
        <figcaption><Author small /></figcaption>
      </figure>
    );
  }
  return (
    <figure className="t-card">
      <svg className="t-mark" viewBox="0 0 32 24" width="30" height="22" aria-hidden="true">
        <path d="M0 24V13.7C0 5.9 4.4 1.1 12.2 0l1.3 3.6C9.1 4.9 6.8 7.6 6.6 11.5H12V24H0Zm19 0V13.7C19 5.9 23.4 1.1 31.2 0l1.3 3.6c-4.4 1.3-6.7 4-6.9 7.9H31V24H19Z" fill="currentColor" />
      </svg>
      <blockquote>{quote}</blockquote>
      <figcaption><Author /></figcaption>
    </figure>
  );
}
