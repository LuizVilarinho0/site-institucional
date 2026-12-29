import { PageHead } from '../components/PageHead';
import { ProjectGrid } from '../components/ProjectGrid';
import { SiteShowcase } from '../components/SiteFrame';
import { cases, sites } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { projectsMeta } from '../lib/seo';

export function ProjectsPage() {
  usePageMeta(projectsMeta);
  return (
    <>
      <PageHead lines={['Projetos para', 'ver de perto.']} lead="Sistemas próprios, sites no ar e operações de marketplace, com o que foi feito em cada um." />
      <ProjectGrid id="feitos" title="Sistemas próprios" text="Abra cada um para ver as telas, os recursos e como funciona." items={cases.filter((c) => !c.before)} />
      <section id="sites" className="projects" aria-labelledby="sites-title">
        <div className="container">
          <div className="projects-head reveal">
            <h2 id="sites-title" className="two-tone">
              Sites
            </h2>
            <p>A página inteira, como ela está no ar. Passe o mouse ou arraste para rolar.</p>
          </div>
          <SiteShowcase items={sites} />
        </div>
      </section>
      <ProjectGrid
        id="antes"
        title="A experiência que trouxemos"
        items={cases.filter((c) => c.before)}
      />
    </>
  );
}
