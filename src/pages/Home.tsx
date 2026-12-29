import { Hero } from '../components/Hero';
import { HomePosts, HomeProjects, HomeServices, HomeStory } from '../components/HomeSections';
import { Intro } from '../components/Intro';
import { Platforms } from '../components/Platforms';
import { ProductBand } from '../components/ProductBand';
import { usePageMeta } from '../hooks/usePageMeta';
import { homeMeta } from '../lib/seo';

// Resumo de tudo: cada parte leva à sua página. Escuro (fundo) e claro se alternam.
export function Home() {
  usePageMeta(homeMeta);
  return (
    <>
      <Hero />
      <Intro />
      <HomeServices />
      <Platforms />
      <HomeStory />
      <HomeProjects />
      <ProductBand />
      <HomePosts />
    </>
  );
}
