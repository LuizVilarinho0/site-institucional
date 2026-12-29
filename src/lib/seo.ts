import { posts } from '../data/blog';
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
  'Marketplaces, tráfego pago, SEO, sites e sistemas para quem quer vender mais com margem. Ribeirão Preto (SP), atendimento em todo o Brasil.';

/** Corta em até `max` caracteres sem partir palavra, para o snippet não sair truncado pelo Google. */
export function clip(text: string, max = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '')}…`;
}

export const homeMeta: PageMeta = { path: '/', title: BRAND, description: HOME_DESCRIPTION };

export const aboutMeta: PageMeta = {
  path: '/sobre/',
  title: `Sobre nós | ${company.name}`,
  description: 'Conheça Luiz Vilarinho e Victor Hugo, os sócios da Kairos: o que cada um faz, a formação, o significado do nome e como trabalhamos.',
};
export const servicesMeta: PageMeta = {
  path: '/servicos/',
  title: `Serviços: marketplaces, tráfego pago, SEO, sites e sistemas | ${company.name}`,
  description: 'Gestão de Mercado Livre, Shopee, Amazon e Magalu, tráfego pago, SEO, sites e sistemas sob medida. Veja o que está incluso, os planos e os preços.',
};
export const projectsMeta: PageMeta = {
  path: '/projetos/',
  title: `Projetos | ${company.name}`,
  description: 'Kairos CRM, kairos AWH, sites no ar e operações de marketplace e anúncios. Veja as telas e como cada projeto foi feito.',
};
export const blogMeta: PageMeta = {
  path: '/blog/',
  title: `Blog: marketplaces, anúncios, Google e sistemas | ${company.name}`,
  description: 'Respostas diretas para quem vende online: como calcular preço, quando usar o Full, quanto investir em anúncio e como aparecer no Google.',
};
export const contactMeta: PageMeta = {
  path: '/contato/',
  title: `Contato | ${company.name}`,
  description: 'Fale com a Kairos pelo WhatsApp ou por e-mail. A primeira conversa é gratuita e respondemos em até 1 dia útil.',
};

export const postMeta = (slug: string): PageMeta | null => {
  const p = posts.find((x) => x.slug === slug);
  return p ? { path: `/blog/${p.slug}/`, title: `${p.title} | ${company.name}`, description: clip(p.description) } : null;
};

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
    aboutMeta,
    servicesMeta,
    ...services.map((s) => serviceMeta(s.slug)!),
    projectsMeta,
    ...unique(cases).map((c) => caseMeta(c.slug)!),
    blogMeta,
    ...posts.map((p) => postMeta(p.slug)!),
    contactMeta,
    ...legalDocs.map(legalMeta),
  ];
}

/** Endereço absoluto: o Google e as prévias de link (WhatsApp, LinkedIn) exigem URL completa. */
export const absolute = (siteUrl: string, path: string) => `${siteUrl.replace(/\/$/, '')}${path === '/' ? '/' : path}`;
