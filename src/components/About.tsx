import { about, company } from '../data/content';
import { KairosDrop } from './Brand';
import { MonoBar, TwoTone } from './ui';

export function About() {
  return (
    <section id="sobre" className="about" aria-labelledby="sobre-title">
      <div className="container">
        <MonoBar left="Sobre" center={company.name} right="E-commerce · Desenvolvimento" />

        <div className="about-statement reveal">
          <TwoTone id="sobre-title" lines={['A hora certa de agir', 'vem dos dados.']} className="display-lg" />
        </div>

        <div className="about-grid">
          {/* Card com o significado do nome (no lugar de foto). */}
          <aside className="name-card reveal" aria-label="O significado de Kairos">
            <div className="name-card-top">
              <KairosDrop height={60} />
              <span className="mono">καιρός · kairós</span>
            </div>
            <dl className="name-card-words">
              {about.brand.map((b) => (
                <div key={b.word} className="name-word">
                  <dt>
                    <span className="name-word-en">{b.word}</span>
                    <span className="mono name-word-pt">{b.translation}</span>
                  </dt>
                  <dd>
                    <p>{b.meaning}</p>
                    <p className="name-word-practice">{b.inPractice}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>

          <div className="about-text">
            {about.paragraphs.map((p, i) => (
              <p key={p} className={`reveal ${i === 0 ? 'about-lead' : ''}`}>
                {p}
              </p>
            ))}

            <dl className="facts reveal">
              {about.facts.map((f) => (
                <div key={f.term} className="fact">
                  <dt className="mono">{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="principles reveal">
              <h3 className="mono">Como trabalhamos</h3>
              <ol>
                {about.principles.map((p, i) => (
                  <li key={p.title}>
                    <span className="mono principle-num">{String(i + 1).padStart(2, '0')}</span>{' '}
                    <span className="principle-title">{p.title}</span>
                    <span className="principle-text">{p.text}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="stack reveal">
              {Object.entries(about.stack).map(([group, items]) => (
                <div key={group} className="stack-group">
                  <h3 className="mono">{group}</h3>
                  <ul className="chips">
                    {items.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
