import { About } from '../components/About';
import { PageHead } from '../components/PageHead';
import { founders } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { aboutMeta } from '../lib/seo';

export function AboutPage() {
  usePageMeta(aboutMeta);
  return (
    <>
      <PageHead
        lines={['Quem faz', 'a Kairos.']}
        lead="Somos uma empresa de Ribeirão Preto que cuida de marketplaces, anúncios, sites e sistemas. A ideia nasceu em 2023, na rotina de lojas online, e virou empresa em 2026."
      />

      <section className="founders" aria-labelledby="founders-title">
        <div className="container">
          <h2 id="founders-title" className="sr-only">
            Os sócios
          </h2>
          <ul>
            {founders.map((f) => (
              <li key={f.name} className="founder reveal">
                <img src={f.photo} alt={f.alt} width={640} height={800} decoding="async" />
                <div>
                  <h3>{f.name}</h3>
                  <p className="founder-role">
                    {f.role}
                    {f.age && `, ${f.age} anos`}
                  </p>
                  <p>{f.text}</p>
                  <dl>
                    {f.details.map(([term, value]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <About />
    </>
  );
}
