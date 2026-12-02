import { TESTIMONIALS } from "@/data/testimonials";

/** Wraps the first occurrence of `part` in a yellow <mark>. */
function withHighlight(quote: string, part?: string) {
  const i = part ? quote.indexOf(part) : -1;
  if (!part || i < 0) return quote;
  return (
    <>
      {quote.slice(0, i)}
      <mark className="t-hl">{part}</mark>
      {quote.slice(i + part.length)}
    </>
  );
}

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
            <blockquote>&ldquo;{withHighlight(t.quote, t.highlight)}&rdquo;</blockquote>
            <figcaption className="t-author">
              {t.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="t-avatar t-photo" src={t.photo} alt={`${t.name}, ${t.role}`} width={40} height={40} loading="lazy" decoding="async" />
              ) : (
                <span className="t-avatar" aria-hidden="true">{t.name.charAt(0)}</span>
              )}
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
