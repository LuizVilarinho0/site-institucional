import { brandLogos } from '../data/content';

/** Letreiro das plataformas e ferramentas que usamos. O texto deixa claro que não são clientes nem parceiros. */
export function Platforms() {
  return (
    <section className="platforms" aria-labelledby="platforms-title">
      <div className="container platforms-head reveal">
        <h2 id="platforms-title">Plataformas e ferramentas com que trabalhamos</h2>
      </div>
      <div className="marquee">
        <ul className="sr-only">
          {brandLogos.map((b) => (
            <li key={b.name}>{b.name}</li>
          ))}
        </ul>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((dup) => (
            <span key={dup} className="marquee-group">
              {brandLogos.map((b) => (
                <span key={b.name} className={`marquee-item ${b.wordmark ? 'is-wordmark' : ''}`}>
                  <img src={b.src} alt="" loading="lazy" decoding="async" />
                  {!b.wordmark && <span>{b.name}</span>}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
