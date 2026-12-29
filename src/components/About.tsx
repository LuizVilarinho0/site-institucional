import { useRef } from 'react';
import { about } from '../data/content';
import { gsap, onEnter, useGSAP } from '../lib/gsap';
import { KairosDrop } from './Brand';
import { Sheet, TwoTone } from './ui';

/**
 * O nome da empresa numa régua: Chronos são os riscos iguais, um depois do outro; Kairós é o ponto em que a gota cai.
 * Embaixo, o jeito de trabalhar.
 */
export function About() {
  const root = useRef<HTMLDivElement>(null);
  const [chronos, kairos] = about.brand;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // O tempo corre pela régua e a gota cai no instante certo.
        gsap
          .timeline({ scrollTrigger: onEnter('.ruler', 'top 72%') })
          .from('.ruler-chronos', { clipPath: 'inset(0 100% 0 0)', duration: 1.3, ease: 'none' })
          .from('.ruler-mark', { scaleY: 0, duration: 0.5, ease: 'power3.out' })
          .from('.ruler-drop', { y: -90, autoAlpha: 0, duration: 0.55, ease: 'power2.in' }, '<-0.1')
          .from('.ruler-after', { clipPath: 'inset(0 100% 0 0)', duration: 0.9, ease: 'power2.out' });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const word = (b: typeof chronos) => (
    <>
      <h3>{b.word}</h3>
      <p className="ruler-pt">{b.translation}</p>
      <p>{b.meaning}</p>
      <p className="ruler-practice">{b.inPractice}</p>
    </>
  );

  return (
    <>
      <Sheet id="sobre" labelledBy="sobre-title" className="meaning">
        <div className="container" ref={root}>
          <TwoTone id="sobre-title" lines={['Kairós é o momento', 'certo de agir.']} className="display-md" />
          <div className="ruler">
            <div className="ruler-word">
              <span className="ruler-line ruler-chronos" aria-hidden="true" />
              {word(chronos)}
            </div>
            <div className="ruler-word ruler-word--now">
              <span className="ruler-line ruler-after" aria-hidden="true" />
              <span className="ruler-mark" aria-hidden="true" />
              <span className="ruler-drop" aria-hidden="true">
                <KairosDrop height={54} />
              </span>
              {word(kairos)}
            </div>
          </div>
        </div>
      </Sheet>

      <section className="ways" aria-labelledby="ways-title">
        <div className="container ways-grid">
          <div>
            <h2 id="ways-title" className="two-tone display-md reveal">
              Como trabalhamos
            </h2>
            <dl className="ways-facts reveal">
              {about.facts.map((f) => (
                <div key={f.term}>
                  <dt>{f.term}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ul className="ways-list">
            {about.principles.map((p) => (
              <li key={p.title} className="reveal">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
