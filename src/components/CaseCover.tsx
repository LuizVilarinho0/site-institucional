import type { Case } from '../data/content';

/** Capa de um trabalho: print do próprio sistema (com o selo) ou foto. */
export function CaseCover({ cover }: { cover: Case['cover'] }) {
  return (
    <>
      <img className={cover.real ? 'is-print' : 'is-photo'} src={cover.src} alt={cover.alt} loading="lazy" decoding="async" width={1600} height={1000} />
      {cover.real && <span className="real-tag">Print real</span>}
    </>
  );
}
