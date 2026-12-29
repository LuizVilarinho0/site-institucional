import type { ReactNode } from 'react';
import { isDraft, legalDocs, type LegalBlock, type LegalDoc } from '../data/legal';
import { usePageMeta } from '../hooks/usePageMeta';
import { legalMeta } from '../lib/seo';

/** [[trecho a confirmar]] vira destaque; [palavra](/endereco/) vira link. */
export function rich(text: string): ReactNode[] {
  return text.split(/(\[\[.+?\]\]|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const pending = /^\[\[(.+)\]\]$/.exec(part);
    if (pending) return <mark key={i}>{pending[1]}</mark>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      return (
        <a key={i} href={link[2]}>
          {link[1]}
        </a>
      );
    }
    return part;
  });
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') return <p>{rich(block)}</p>;
  return (
    <ul>
      {block.list.map((item) => (
        <li key={item}>{rich(item)}</li>
      ))}
    </ul>
  );
}

/** Página de texto: política de privacidade e termos de uso. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  usePageMeta(legalMeta(doc));
  return (
    <article className="legal container">
      <header className="legal-head">
        <h1>{doc.title}</h1>
        <p className="legal-date">Última atualização: {rich(doc.updated)}</p>
      </header>

      {isDraft(doc) && (
        <p className="legal-draft" role="note">
          <strong>Rascunho, ainda sem validade.</strong> Os trechos <mark>destacados</mark> precisam ser preenchidos ou
          confirmados, e o texto precisa da revisão de um advogado.
        </p>
      )}

      <section className="legal-summary" aria-labelledby="resumo" data-tone="dark">
        <h2 id="resumo">O mais importante</h2>
        <ul>
          {doc.summary.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p>Este resumo ajuda na leitura. O que vale é o texto completo abaixo.</p>
      </section>

      <div className="legal-body">
        <nav className="legal-index" aria-label="Nesta página">
          <ul>
            {doc.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="legal-text">
          {doc.sections.map((s) => (
            <section key={s.id} id={s.id}>
              <h2>{s.title}</h2>
              {s.body.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </section>
          ))}
          <p className="legal-others">
            {legalDocs
              .filter((d) => d !== doc)
              .map((d) => (
                <a key={d.slug} href={d.path}>
                  {d.title}
                </a>
              ))}
          </p>
        </div>
      </div>
    </article>
  );
}
