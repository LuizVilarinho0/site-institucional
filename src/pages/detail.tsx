import { CaseCover } from '../components/CaseCover';
import { ArrowIcon } from '../components/Icons';
import { caseUrl } from '../components/Results';
import { type Case } from '../data/content';

export const unitLabel = {
  commerce: 'E-commerce',
  tech: 'Desenvolvimento',
} as const;

/** Grade de trabalhos relacionados, cada um levando à sua página. */
export function RelatedCases({ title, items }: { title: string; items: Case[] }) {
  if (!items.length) return null;
  return (
    <section className="related" aria-labelledby="related-title">
      <div className="container">
        <h2 id="related-title" className="two-tone display-md reveal">
          <span className="tt-strong">{title}</span>
        </h2>
        <ul className="rel-grid">
          {items.map((c, i) => (
            <li key={c.slug} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <a className="rel-card" href={caseUrl(c.slug)}>
                <div className="rel-cover">
                  <CaseCover cover={c.cover} />
                </div>
                <span className="mono rel-unit">{unitLabel[c.unit]}</span>
                <span className="rel-title">{c.title}</span>
                <span className="rel-client">{c.client}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Link grande para o próximo item (serviço ou trabalho). */
export function NextLink({ label, title, href }: { label: string; title: string; href: string }) {
  return (
    <div className="container">
      <a className="next-link reveal" href={href}>
        <span className="mono">{label}</span>
        <span className="next-title">
          {title}
          <ArrowIcon size={28} />
        </span>
      </a>
    </div>
  );
}
