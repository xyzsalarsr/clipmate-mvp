import { TESTIMONIALS } from "@/data/testimonials";

/** Client quotes from data/testimonials.ts. Renders nothing while the list is empty. */
export function Testimonials() {
  if (!TESTIMONIALS.length) return null;
  return (
    <section id="testimonials" style={{ paddingTop: 0 }}>
      <div className="wrap center">
        <p className="eyebrow">What clients say</p>
        <h2>
          Good content. <span className="hl">Happy people.</span>
        </h2>
      </div>
      <div className="wrap t-grid">
        {TESTIMONIALS.map((t) => (
          <figure className="t-card" key={t.quote}>
            {t.result && <div className="t-result">{t.result}</div>}
            <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="t-author">
              <span className="t-avatar" aria-hidden="true">{t.name.charAt(0)}</span>
              <span>
                <b>{t.name}</b>
                <small>{t.role}</small>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
