import { useEffect } from 'react';
import { company } from '../data/content';

const BASE = `${company.name} | Gestão de marketplaces e desenvolvimento de software`;

/** Título da aba por página. Sem argumento, volta ao título da página inicial. */
export function usePageTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} | ${company.name}` : BASE;
  }, [title]);
}
