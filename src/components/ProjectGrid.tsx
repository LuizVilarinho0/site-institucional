import type { Case } from '../data/content';
import { caseUrl } from '../lib/urls';
import { CaseCover } from './CaseCover';

/** Grade de projetos com resumo e, quando houver, o resultado. */
export function ProjectGrid({ id, title, text, items }: { id: string; title: string; text?: string; items: Case[] }) {
  return (
    <section className="projects" aria-labelledby={id}>
      <div className="container">
        <div className="projects-head reveal">
          <h2 id={id} className="two-tone">
            {title}
          </h2>
          {text && <p>{text}</p>}
        </div>
        <ul className={`proj-grid ${items.length === 2 ? 'proj-grid--2' : ''}`}>
          {items.map((c, i) => (
            <li key={c.slug} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <a className="rel-card" href={caseUrl(c.slug)}>
                <div className="rel-cover">
                  <CaseCover cover={c.cover} />
                </div>
                <span className="rel-title">{c.title}</span>
                <span className="rel-client">
                  {c.client} · {c.period}
                </span>
                <span className="proj-text">{c.summary}</span>
                {c.metric && (
                  <span className="proj-metric">
                    <b>{c.metric.value}</b> {c.metric.label}
                  </span>
                )}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
