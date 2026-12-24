import { useParams } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { notFoundMeta, serviceMeta } from '../lib/seo';
import { NotFound } from './NotFound';
import { MarketplacesPage } from './servicos/MarketplacesPage';
import { SistemasPage } from './servicos/SistemasPage';
import { SitesPage } from './servicos/SitesPage';

/** Página de cada serviço, com a própria demonstração. */
const PAGES: Record<string, () => JSX.Element> = {
  'operacao-de-marketplaces': MarketplacesPage,
  'sites-e-landing-pages': SitesPage,
  'sistemas-crm-e-automacao': SistemasPage,
};

export function ServicePage() {
  const { slug = '' } = useParams();
  usePageMeta(serviceMeta(slug) ?? notFoundMeta(`/servicos/${slug}/`));
  const Page = PAGES[slug];
  return Page ? <Page key={slug} /> : <NotFound />;
}
