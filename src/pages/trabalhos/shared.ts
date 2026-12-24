import { caseUrl } from '../../components/Results';
import { cases, messages } from '../../data/content';

/** Dados comuns de uma página de trabalho: outros trabalhos (primeiro os da mesma área) e o próximo. */
export function caseData(slug: string) {
  const index = cases.findIndex((c) => c.slug === slug);
  const c = cases[index];
  const next = cases[(index + 1) % cases.length];
  const items = [...cases.filter((o) => o.unit === c.unit), ...cases.filter((o) => o.unit !== c.unit)]
    .filter((o) => o !== c && o !== next)
    .slice(0, 3);
  return {
    cta: { label: 'Falar com a Kairos', message: c.unit === 'commerce' ? messages.diagnostico : messages.tecnologia },
    related: { title: 'Outros trabalhos', items },
    next: { label: 'Próximo trabalho', title: next.title, href: caseUrl(next.slug) },
  };
}
