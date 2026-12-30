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
  /** Imagem da prévia do link (WhatsApp, redes). Sem ela, vale a da Kairos. */
  image?: string;
};

export const DEFAULT_IMAGE = '/brand/previa-kairos.png';
const PRODUCT_IMAGE: Record<string, string> = {
  'kairos-crm': '/brand/previa-crm.png',
  'kairos-awh': '/brand/previa-awh.png',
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
  title: 'Sobre nós: os sócios da Kairos, em Ribeirão Preto',
  description: 'Conheça Luiz Vilarinho e Victor Hugo, os sócios da Kairos: o que cada um faz, a formação, o significado do nome e como trabalhamos.',
};
export const servicesMeta: PageMeta = {
  path: '/servicos/',
  title: `Serviços de marketplaces, anúncios, SEO e sites | ${company.name}`,
  description: 'Gestão de Mercado Livre, Shopee, Amazon e Magalu, tráfego pago, SEO, sites e sistemas sob medida. Veja o que está incluso, os planos e os preços.',
};
export const projectsMeta: PageMeta = {
  path: '/projetos/',
  title: `Projetos: CRM, sites e lojas em marketplaces | ${company.name}`,
  description: 'Kairos CRM, kairos AWH, sites no ar e operações de marketplace e anúncios. Veja as telas e como cada projeto foi feito.',
};
export const blogMeta: PageMeta = {
  path: '/blog/',
  title: `Blog: marketplaces, anúncios, Google e sistemas | ${company.name}`,
  description: 'Respostas diretas para quem vende online: como calcular preço, quando usar o Full, quanto investir em anúncio e como aparecer no Google.',
};
export const contactMeta: PageMeta = {
  path: '/contato/',
  title: 'Contato: fale com a Kairos pelo WhatsApp',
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

/**
 * Título e descrição para o Google e para os anúncios, com as palavras que as pessoas pesquisam. O nome
 * que aparece no menu e nas páginas continua no content.ts. Título: até 60 caracteres.
 */
const SEARCH: Record<string, { title: string; description?: string }> = {
  'operacao-de-marketplaces': {
    title: 'Gestão de marketplaces: Mercado Livre e Shopee',
    description: 'Gestão da sua loja no Mercado Livre, na Shopee, na Amazon e no Magalu: anúncios, preço por canal, campanhas, Full e reputação. As contas ficam no seu CNPJ.',
  },
  'trafego-pago': {
    title: 'Gestão de tráfego pago: Google Ads e Meta Ads',
    description: 'Gestão de anúncios no Google, no Instagram e no Facebook, com a medição de vendas e contatos instalada antes da primeira campanha.',
  },
  seo: {
    title: 'Serviço de SEO para empresas, no Google e nas IAs',
    description: 'Pesquisa de palavras, correção técnica, textos e Perfil da Empresa para o seu site ser encontrado no Google e nas respostas de inteligência artificial.',
  },
  'sites-e-landing-pages': {
    title: 'Criação de sites e landing pages para empresas',
    description: 'Criação de sites e páginas de venda sob medida: abrem rápido no celular, saem prontos para o Google e levam o visitante até o seu WhatsApp.',
  },
  'sistemas-crm-e-automacao': {
    title: 'Sistema sob medida, CRM e automação para empresas',
    description: 'Desenvolvimento de sistema sob medida, CRM e automação: clientes, vendas, orçamentos e relatórios em um banco de dados só, ligado ao seu ERP.',
  },
  'kairos-crm': { title: 'Kairos CRM: CRM para indústrias, ligado ao ERP' },
  'kairos-awh': { title: 'kairos AWH: mensagens no WhatsApp para empresas' },
  'reativacao-de-marketplaces': { title: 'Reativação de quatro lojas em marketplaces' },
  'loja-do-zero-ao-full': { title: 'Loja no Mercado Livre, do zero ao Full' },
  'midia-paga-para-agencia': { title: 'Google Ads e Meta Ads para clientes de agência' },
};
/** Assina com o nome da empresa, menos quando o título já começa com ele. */
const signed = (title: string) => (/^kairos/i.test(title) ? title : `${title} | ${company.name}`);

export const serviceMeta = (slug: string): PageMeta | null => {
  const s = services.find((x) => x.slug === slug);
  return s
    ? { path: `/servicos/${s.slug}/`, title: signed(SEARCH[slug]?.title ?? s.title), description: clip(SEARCH[slug]?.description ?? s.text) }
    : null;
};

export const caseMeta = (slug: string): PageMeta | null => {
  const c = cases.find((x) => x.slug === slug);
  return c ? { path: `/trabalhos/${c.slug}/`, title: signed(SEARCH[slug]?.title ?? c.title), description: clip(c.summary), image: PRODUCT_IMAGE[slug] } : null;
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
