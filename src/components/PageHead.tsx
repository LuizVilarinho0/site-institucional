import type { ReactNode } from 'react';

/** Topo das páginas internas: título grande, uma frase e, se houver, ações. */
export function PageHead({ lines, lead, children }: { lines: string[]; lead: string; children?: ReactNode }) {
  return (
    <header className="phead">
      <div className="container phead-grid">
        <h1 className="two-tone display-lg">
          {lines.map((l, i) => (
            <span key={l} className={i === 0 ? 'tt-strong' : 'tt-soft'}>
              {l}
              {i < lines.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <div className="phead-side">
          <p>{lead}</p>
          {children}
        </div>
      </div>
    </header>
  );
}
