import { useParams } from 'react-router-dom';
import { AwhStory } from '../components/AwhStory';
import { Contact } from '../components/Contact';
import { CrmStory } from '../components/CrmStory';
import { ProductShowcase } from '../components/ProductShowcase';
import { SalesHero } from '../components/SalesHero';
import { cases } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { caseMeta, notFoundMeta } from '../lib/seo';
import { NextLink, RelatedCases } from './detail';
import { NotFound } from './NotFound';
import { EmbarquePage } from './trabalhos/EmbarquePage';
import { IndustriaPage } from './trabalhos/IndustriaPage';
import { LojaPage } from './trabalhos/LojaPage';
import { MidiaPage } from './trabalhos/MidiaPage';
import { ReativacaoPage } from './trabalhos/ReativacaoPage';
import { caseData } from './trabalhos/shared';

/** Cena animada de cada produto com página de venda. */
const STORIES: Record<string, () => JSX.Element> = { 'kairos-awh': AwhStory, 'kairos-crm': CrmStory };

/** Página de cada trabalho. Um trabalho novo em content.ts precisa de uma página aqui. */
const PAGES: Record<string, () => JSX.Element> = {
  'site-institucional-industrial': IndustriaPage,
  'reativacao-de-marketplaces': ReativacaoPage,
  'loja-do-zero-ao-full': LojaPage,
  'embarque-por-reconhecimento-facial': EmbarquePage,
  'midia-paga-para-agencia': MidiaPage,
};

export function CasePage() {
  const { slug = '' } = useParams();
  const c = cases.find((x) => x.slug === slug);
  usePageMeta(caseMeta(slug) ?? notFoundMeta(`/trabalhos/${slug}/`));

  const Page = PAGES[slug];
  if (c && Page) return <Page key={slug} />;
  if (!c?.product?.sales || !c.link) return <NotFound />;

  // Produtos: promessa, cena do problema e da solução, telas e planos.
  const Scene = STORIES[slug];
  const { related, next } = caseData(slug);
  return (
    <article className="detail detail--sales" key={slug}>
      <SalesHero product={c.product} cta={c.link} />
      {Scene && <Scene />}
      <div className="container">
        <ul className="outcomes">
          {c.product.sales.outcomes.map((o, i) => (
            <li key={o.title} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <ProductShowcase product={c.product} />
      <div id="outros">
        <RelatedCases title={related.title} items={related.items} />
      </div>
      <NextLink {...next} />
      <Contact />
    </article>
  );
}
