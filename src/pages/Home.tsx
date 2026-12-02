import { About } from '../components/About';
import { Calculator } from '../components/Calculator';
import { Clients } from '../components/Clients';
import { Contact } from '../components/Contact';
import { Engagement } from '../components/Engagement';
import { Faq } from '../components/Faq';
import { Hero } from '../components/Hero';
import { Intro } from '../components/Intro';
import { Process } from '../components/Process';
import { Results } from '../components/Results';
import { ProductBand } from '../components/ProductBand';
import { Services } from '../components/Services';
import { usePageMeta } from '../hooks/usePageMeta';
import { homeMeta } from '../lib/seo';

// Ritmo das seções: escuro (fundo) e claro (blocos arredondados) se alternam.
export function Home() {
  usePageMeta(homeMeta);
  return (
    <>
      <Hero />
      <Intro />
      <Clients />
      <Services />
      <Results />
      <ProductBand />
      <Engagement />
      <Calculator />
      <Process />
      <About />
      <Faq />
      <Contact />
    </>
  );
}
