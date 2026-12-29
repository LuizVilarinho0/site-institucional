import { Calculator } from '../components/Calculator';
import { Engagement } from '../components/Engagement';
import { PageHead } from '../components/PageHead';
import { Platforms } from '../components/Platforms';
import { Process } from '../components/Process';
import { Services } from '../components/Services';
import { servicesIntro } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { servicesMeta } from '../lib/seo';

export function ServicesPage() {
  usePageMeta(servicesMeta);
  return (
    <>
      <PageHead lines={servicesIntro.title} lead={servicesIntro.text} />
      <Services />
      <Platforms />
      <Engagement />
      <Calculator />
      <Process />
    </>
  );
}
