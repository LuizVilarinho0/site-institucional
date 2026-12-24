import { cases, company, services } from '../data/content';
import { isDraft, legalDocs, type LegalDoc } from '../data/legal';

/**
 * Título, descrição e endereço de cada página do site, num só lugar.
 *
 * Usado em dois momentos: no navegador (usePageMeta troca as metatags a cada página) e no build
 * (vite.config gera sitemap.xml, robots.txt e llms.txt a partir da mesma lista).
 */

export type PageMeta = {
  /**
   * Caminho a partir da raiz, sempre com barra no fim ("/", "/servicos/x/"). O Render só serve o
   * HTML pré-renderizado (servicos/x/index.html) quando o endereço termina em barra; sem ela, a
   * regra de Rewrite entrega o HTML da home.
   */
  path: string;
  title: string;
  description: string;
  /** Página que não deve ir para o Google (ex.: 404). */
  noindex?: boolean;
};

/** Nome com o descritor fixo: "Kairos" sozinho se confunde com outras empresas. */
export const BRAND = `${company.name} | Gestão de marketplaces e desenvolvimento de software`;

const HOME_DESCRIPTION =
  'Gestão de Mercado Livre, Shopee, Amazon e Magalu e desenvolvimento de sites, CRMs e automações sob medida. Ribeirão Preto (SP), atendimento em todo o Brasil.';

/** Corta em até `max` caracteres sem partir palavra, para o snippet não sair truncado pelo Google. */
export function clip(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '')}…`;
}

export const homeMeta: PageMeta = { path: '/', title: BRAND, description: HOME_DESCRIPTION };

export const notFoundMeta = (path: string): PageMeta => ({
  path,
  title: `Página não encontrada | ${company.name}`,
  description: HOME_DESCRIPTION,
  noindex: true,
});

export const serviceMeta = (slug: string): PageMeta | null => {
  const s = services.find((x) => x.slug === slug);
  return s ? { path: `/servicos/${s.slug}/`, title: `${s.title} | ${company.name}`, description: clip(s.text) } : null;
};

export const caseMeta = (slug: string): PageMeta | null => {
  const c = cases.find((x) => x.slug === slug);
  return c ? { path: `/trabalhos/${c.slug}/`, title: `${c.title} | ${company.name}`, description: clip(c.summary) } : null;
};

export const legalMeta = (doc: LegalDoc): PageMeta => ({
  path: doc.path,
  title: `${doc.title} | ${company.name}`,
  description: clip(doc.description),
  noindex: isDraft(doc),
});

/** Todas as páginas do site, na ordem do sitemap (que deixa de fora as marcadas com noindex). */
export function allPages(): PageMeta[] {
  const unique = <T extends { slug: string }>(list: T[]) => list.filter((x, i) => list.findIndex((y) => y.slug === x.slug) === i);
  return [
    homeMeta,
    ...services.map((s) => serviceMeta(s.slug)!),
    ...unique(cases).map((c) => caseMeta(c.slug)!),
    ...legalDocs.map(legalMeta),
  ];
}

/** Endereço absoluto: o Google e as prévias de link (WhatsApp, LinkedIn) exigem URL completa. */
export const absolute = (siteUrl: string, path: string) => `${siteUrl.replace(/\/$/, '')}${path === '/' ? '/' : path}`;
