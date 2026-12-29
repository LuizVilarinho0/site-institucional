import { useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { notFoundMeta, serviceMeta } from '../lib/seo';
import { NotFound } from './NotFound';
import { MarketplacesPage } from './servicos/MarketplacesPage';
import { SeoPage } from './servicos/SeoPage';
import { SistemasPage } from './servicos/SistemasPage';
import { SitesPage } from './servicos/SitesPage';
import { TrafegoPage } from './servicos/TrafegoPage';

/** Página de cada serviço, com a própria demonstração. */
const PAGES: Record<string, () => JSX.Element> = {
  'operacao-de-marketplaces': MarketplacesPage,
  'trafego-pago': TrafegoPage,
  seo: SeoPage,
  'sites-e-landing-pages': SitesPage,
  'sistemas-crm-e-automacao': SistemasPage,
};

export function ServicePage() {
  const { slug = '' } = useParams();
  usePageMeta(serviceMeta(slug) ?? notFoundMeta(`/servicos/${slug}/`));
  const Page = PAGES[slug];
  return Page ? <Page key={slug} /> : <NotFound />;
}
