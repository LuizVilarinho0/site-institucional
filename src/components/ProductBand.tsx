import { useRef } from 'react';
import { kairosCrm } from '../data/content';
import { gsap, useGSAP } from '../lib/gsap';
import { ArrowIcon } from './Icons';
import { caseUrl } from './Results';
import { LinkButton } from './ui';

/** Página inicial: o Kairos CRM em destaque, com a tela que se endireita ao rolar. */
export function ProductBand() {
  const root = useRef<HTMLElement>(null);
  const p = kairosCrm;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({
            scrollTrigger: { trigger: '.pband-stage', start: 'top bottom', end: 'center 55%', scrub: true },
          })
          .fromTo('.pband-win', { rotateX: 28, scale: 0.84, yPercent: 6 }, { rotateX: 0, scale: 1, yPercent: 0, ease: 'none' })
          .fromTo('.pband-phone', { yPercent: 40 }, { yPercent: 0, ease: 'none' }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="kairos-crm" className="pband" aria-labelledby="pband-title">
      <div className="container">
        <div className="pband-head">
          <p className="mono product-kicker reveal">Produto Kairos</p>
          <h2 id="pband-title" className="two-tone display-lg reveal">
            <span className="tt-strong">{p.name}</span>
          </h2>
          <p className="product-lead reveal">
            {p.tagline} Vendedor sabe quem ligar, gestor vê o mês inteiro e cada pessoa acessa só o que precisa.
          </p>
          <div className="reveal">
            <LinkButton href={caseUrl('kairos-crm')} icon={<ArrowIcon />} size="lg" variant="solid">
              Conhecer o {p.name}
            </LinkButton>
          </div>
        </div>
        <div className="pband-stage">
          <div className="pband-win appwin">
            <div className="appwin-bar" aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="mono">{p.name} · Dashboard</span>
            </div>
            <div className="appwin-screen">
              <img
                src={p.themes.dark.src}
                srcSet={`${p.themes.dark.srcSmall} 1000w, ${p.themes.dark.src} 2000w`}
                sizes="(max-width: 960px) 92vw, 1200px"
                alt={p.themes.dark.alt}
                width={2000}
                height={1250}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="pband-phone phone">
            <img src={p.phones[0].src} alt={p.phones[0].alt} width={780} height={1688} loading="lazy" decoding="async" />
          </div>
        </div>
        <dl className="product-numbers">
          {p.numbers.map((n, i) => (
            <div key={n.label} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <dt>{n.value}</dt>
              <dd>{n.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
