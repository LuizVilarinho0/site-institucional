import { useRef } from 'react';
import { hero } from '../data/content';
import { gsap, SCROLL_MOTION, useGSAP } from '../lib/gsap';
import { ArrowIcon } from './Icons';
import { LinkButton } from './ui';

/** Separa "R$ 2M+" em prefixo, número e sufixo para a contagem animada. */
function splitStat(value: string) {
  const m = value.match(/^(\D*?)(\d+(?:[.,]\d+)?)(.*)$/);
  return m ? { prefix: m[1], num: Number(m[2].replace(',', '.')), suffix: m[3] } : null;
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ motion: '(prefers-reduced-motion: no-preference)', desktop: SCROLL_MOTION }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const desktop = ctx.conditions.desktop;
        // Entrada: a foto assenta, o texto sobe linha a linha, os números contam.
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        // O recorte do cartão redesenha a tela toda a cada quadro: no celular a foto só assenta.
        if (desktop) tl.from('.hero-card', { clipPath: 'inset(4% 3% 4% 3% round 48px)', duration: 1.6, ease: 'power4.inOut' });
        tl.from('.hero-bg img', { scale: 1.25, duration: 2.4 }, 0)
          .from('.hero-line-inner', { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0.75)
          .from('.hero-lead, .hero-actions', { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, 1.05)
          .from('.hero-stat', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 1.2)
          .from('.hero-badge', { x: 40, autoAlpha: 0, duration: 1.1 }, 1.3);

        gsap.utils.toArray<HTMLElement>('.hero-stat-value').forEach((el) => {
          const parts = splitStat(el.dataset.value ?? '');
          if (!parts) return;
          const counter = { v: 0 };
          tl.to(
            counter,
            {
              v: parts.num,
              duration: 1.6,
              ease: 'power3.out',
              onUpdate: () => {
                el.textContent = `${parts.prefix}${Math.round(counter.v)}${parts.suffix}`;
              },
            },
            1.25,
          );
        });

        // Ao rolar (só no computador): a foto desce mais devagar, o conteúdo sobe e some, o cartão encolhe.
        if (!desktop) return;
        const scroll = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });
        scroll
          .to('.hero-bg img', { yPercent: 12, ease: 'none' }, 0)
          .to('.hero-content', { y: -80, autoAlpha: 0, ease: 'none' }, 0)
          .to('.hero-foot', { y: -40, autoAlpha: 0, ease: 'none' }, 0)
          .to('.hero-card', { scale: 0.94, ease: 'none' }, 0);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="inicio" ref={root} className="hero" data-tone="dark" aria-labelledby="hero-title">
      <div className="hero-card">
        <div className="hero-bg" aria-hidden="true">
          <picture>
            <source media="(max-width: 700px)" srcSet={hero.image.srcMobile} />
            <img
              src={hero.image.src}
              srcSet={`${hero.image.srcSmall} 1280w, ${hero.image.src} 2400w`}
              sizes="100vw"
              alt=""
              width={2400}
              height={1095}
              {...{ fetchpriority: 'high' }}
            />
          </picture>
        </div>

        <div className="hero-content">
          <h1 id="hero-title" className="hero-title">
            {hero.title.map((line, i) => (
              <span key={line} className={`hero-line ${i === hero.title.length - 1 ? 'is-accent' : ''}`}>
                <span className="hero-line-inner">{line}</span>
                {/* Na tela cada linha é um bloco; no texto (Google, leitor de tela) as palavras não podem grudar. */}
                {i < hero.title.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>

          <p className="hero-lead">{hero.lead}</p>

          <div className="hero-actions">
            <LinkButton href="/contato/" icon={<ArrowIcon />} size="lg" variant="light">
              Agendar diagnóstico
            </LinkButton>
            <LinkButton href="/projetos/" variant="glass" size="lg">
              Ver projetos
            </LinkButton>
          </div>
        </div>

        <div className="hero-foot">
          <dl className="hero-stats">
            {hero.stats.map((s) => (
              <div key={s.label} className="hero-stat">
                <dt>{s.label}</dt>
                <dd className="hero-stat-value" data-value={s.value}>
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="hero-badge">
            <ul className="hero-logos" aria-label="Canais">
              {hero.channelLogos.map((l) => (
                <li key={l.key} className={`hero-logo hero-logo--${l.key}`}>
                  <img src={l.src} alt={l.name} loading="lazy" />
                </li>
              ))}
            </ul>
            <span className="hero-badge-text">Operação nos principais marketplaces</span>
          </div>
        </div>
      </div>
    </section>
  );
}
