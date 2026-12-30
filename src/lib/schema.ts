import { posts } from '../data/blog';
import { cases, company, founders, services } from '../data/content';
import { absolute, allPages } from './seo';

/**
 * Dados estruturados (schema.org) de cada página: dizem ao Google e às IAs o que é um serviço, um
 * sistema ou uma pessoa. Entram no <head> no build (scripts/prerender.mjs). A empresa e o site estão no
 * index.html, e o artigo do blog, na própria página dele (PostPage).
 */

type Node = Record<string, unknown>;

/** Nome curto de cada página no caminho Home > Serviços > SEO. */
const SECTION: Record<string, string> = {
  '/sobre/': 'Sobre nós',
  '/servicos/': 'Serviços',
  '/projetos/': 'Projetos',
  '/blog/': 'Blog',
  '/contato/': 'Contato',
};

/** Seção do menu a que a página pertence ("/trabalhos/x/" fica em Projetos). */
const parentOf = (path: string) =>
  path.startsWith('/trabalhos/') ? '/projetos/' : (Object.keys(SECTION).find((s) => path !== s && path.startsWith(s)) ?? null);

function shortName(path: string): string {
  const slug = path.split('/').filter(Boolean).pop();
  return (
    SECTION[path] ??
    services.find((s) => path === `/servicos/${s.slug}/`)?.title ??
    cases.find((c) => path === `/trabalhos/${c.slug}/`)?.title ??
    posts.find((p) => p.slug === slug)?.title ??
    allPages().find((p) => p.path === path)!.title.split(' | ')[0]
  );
}

function breadcrumb(path: string, url: (p: string) => string): Node {
  const trail = ['/', parentOf(path), path].filter((p): p is string => Boolean(p));
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p === '/' ? company.name : shortName(p),
      item: url(p),
    })),
  };
}

/** "R$ 1.470" → 1470 */
const reais = (price: string) => Number(price.replace(/[^\d,]/g, '').replace(',', '.'));

export function schemaFor(path: string, siteUrl: string): Node | null {
  if (path === '/') return null;
  const url = (p: string) => absolute(siteUrl, p);
  const empresa = { '@id': `${url('/')}#empresa` };
  const graph: Node[] = [breadcrumb(path, url)];
  const description = allPages().find((p) => p.path === path)?.description;

  const service = services.find((s) => path === `/servicos/${s.slug}/`);
  if (service) {
    graph.push({
      '@type': 'Service',
      name: service.title,
      serviceType: service.title,
      description,
      url: url(path),
      provider: empresa,
      areaServed: { '@type': 'Country', name: 'Brasil' },
    });
  }

  const product = cases.find((c) => path === `/trabalhos/${c.slug}/`)?.product;
  if (product) {
    const prices = product.plans?.map((p) => reais(p.price)) ?? [];
    graph.push({
      '@type': 'SoftwareApplication',
      name: product.name,
      description,
      url: url(path),
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Navegador (web)',
      inLanguage: 'pt-BR',
      publisher: empresa,
      ...(prices.length && {
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'BRL',
          lowPrice: Math.min(...prices),
          highPrice: Math.max(...prices),
          offerCount: prices.length,
        },
      }),
    });
  }

  if (path === '/sobre/') {
    graph.push({
      '@type': 'AboutPage',
      url: url(path),
      about: empresa,
      mainEntity: founders.map((f) => ({
        '@type': 'Person',
        name: f.name,
        jobTitle: f.role,
        image: url(f.photo),
        worksFor: empresa,
        // Os perfis publicados hoje são do Luiz, não da empresa.
        ...(f.name === company.founder && { sameAs: Object.values(company.social) }),
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
