import { useState } from 'react';
import { brandLogos, clients, clientsIntro } from '../data/content';
import { ArrowIcon } from './Icons';
import { LinkButton } from './ui';

export function openCase(slug: string) {
  window.dispatchEvent(new CustomEvent('kf:open-case', { detail: slug }));
}

export function Clients() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section id="clientes" className="clients" aria-labelledby="clientes-title">
      <div className="container">
        <div className="clients-head reveal">
          <h2 id="clientes-title" className="sr-only">
            Segmentos atendidos
          </h2>
          <p className="lead-center">{clientsIntro}</p>
          <LinkButton href="#cases" variant="outline">
            Ver portfólio completo
          </LinkButton>
        </div>

        {/* Cada linha abre o case correspondente ao clicar. */}
        <div className={`client-list ${hover !== null ? 'has-hover' : ''}`} onMouseLeave={() => setHover(null)}>
          {clients.map((c, i) => (
            <button
              key={c.name}
              type="button"
              className={`client-row reveal ${hover === i ? 'is-hover' : ''}`}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              onClick={() => openCase(c.slug)}
            >
              <span className="client-name">{c.name}</span>
              <span className="mono client-tags">{c.tags}</span>
              <span className="client-go" aria-hidden="true">
                <ArrowIcon size={20} />
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="marquee" role="region" aria-label="Plataformas e tecnologias com que trabalhamos">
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
