import { useRef, useState } from 'react';
import { type Product, type Shot, whatsappLink } from '../data/content';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { CheckIcon, WhatsAppIcon } from './Icons';
import { LinkButton } from './ui';

const reduced = '(prefers-reduced-motion: no-preference)';

/** Moldura de janela de aplicativo em volta de um print. */
function AppWindow({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="appwin">
      <div className="appwin-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span className="mono">{label}</span>
      </div>
      <div className="appwin-screen">{children}</div>
    </div>
  );
}

function ShotImg({ shot, eager, className }: { shot: Shot; eager?: boolean; className?: string }) {
  return (
    <img
      className={className}
      src={shot.src}
      srcSet={`${shot.srcSmall} 1000w, ${shot.src} 2000w`}
      sizes="(max-width: 960px) 92vw, 60vw"
      alt={shot.alt}
      width={2000}
      height={1250}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

/** Mídia do topo da página do produto: janela com o dashboard e o celular por cima. */
export function ProductStage({ product }: { product: Product }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(reduced, () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' }, delay: 0.5 })
          .from('.pstage-win', { yPercent: 18, rotateX: 14, autoAlpha: 0, duration: 1.6 })
          .from('.pstage-phone', { yPercent: 30, autoAlpha: 0, duration: 1.4 }, 0.35);
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: 'top 60%', end: 'bottom top', scrub: true },
          })
          .to('.pstage-win', { yPercent: -4, ease: 'none' }, 0)
          .to('.pstage-phone', { yPercent: -16, ease: 'none' }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div className="pstage" ref={root}>
      <div className="pstage-win">
        <AppWindow label={product.name}>
          <ShotImg shot={product.themes.dark} eager />
        </AppWindow>
      </div>
      <div className="pstage-phone phone">
        <img src={product.phones[0].src} alt={product.phones[0].alt} width={780} height={1688} decoding="async" />
      </div>
    </div>
  );
}

/** Tour pelas telas: o texto rola à esquerda e a janela fixa troca de tela à direita. */
function Tour({ product }: { product: Product }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const steps = gsap.utils.toArray<HTMLElement>('.ptour-step');
      steps.forEach((step, i) =>
        ScrollTrigger.create({
          trigger: step,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        }),
      );
      const mm = gsap.matchMedia();
      mm.add(`${reduced} and (min-width: 961px)`, () => {
        gsap.fromTo(
          '.ptour-bar i',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: '.ptour-steps', start: 'top 55%', end: 'bottom 55%', scrub: true },
          },
        );
        gsap.from('.ptour-sticky .appwin', {
          rotateX: 16,
          scale: 0.92,
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const current = product.tour[active];

  return (
    <div className="ptour" ref={root}>
      <div className="ptour-steps">
        <div className="ptour-bar" aria-hidden="true">
          <i />
        </div>
        {product.tour.map((t, i) => (
          <section key={t.kicker} className={`ptour-step${i === active ? ' is-active' : ''}`} aria-labelledby={`ptour-${i}`}>
            <p className="mono ptour-kicker">
              <span>{String(i + 1).padStart(2, '0')}</span> {t.kicker}
            </p>
            <h3 id={`ptour-${i}`} className="ptour-title">
              {t.title}
            </h3>
            <p className="ptour-text">{t.text}</p>
            <ul className="ptour-points">
              {t.points.map((p) => (
                <li key={p}>
                  <CheckIcon size={16} />
                  {p}
                </li>
              ))}
            </ul>
            <div className="ptour-inline">
              <AppWindow label={t.kicker}>
                <ShotImg shot={t.shot} />
              </AppWindow>
            </div>
          </section>
        ))}
      </div>
      <div className="ptour-sticky" aria-hidden="true">
        <AppWindow label={`${product.name} · ${current.kicker}`}>
          {product.tour.map((t, i) => (
            <ShotImg key={t.kicker} shot={t.shot} className={i === active ? 'is-active' : undefined} />
          ))}
        </AppWindow>
        <ol className="ptour-dots">
          {product.tour.map((t, i) => (
            <li key={t.kicker} className={i === active ? 'is-active' : undefined} />
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Comparador claro/escuro: arrastar (ou usar as setas do teclado) revela o outro tema. */
function Themes({ product }: { product: Product }) {
  const root = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(50);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(reduced, () => {
        const proxy = { v: 50 };
        gsap
          .timeline({
            scrollTrigger: { trigger: root.current, start: 'top 65%', once: true },
            onUpdate: () => setX(Math.round(proxy.v * 10) / 10),
          })
          .to(proxy, { v: 22, duration: 0.9, ease: 'power2.inOut' })
          .to(proxy, { v: 78, duration: 1.2, ease: 'power2.inOut' })
          .to(proxy, { v: 50, duration: 0.9, ease: 'power2.inOut' });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div className="pthemes" ref={root} style={{ '--x': `${x}%` } as React.CSSProperties}>
      <AppWindow label="Claro e escuro">
        <ShotImg shot={product.themes.light} />
        <div className="pthemes-dark">
          <ShotImg shot={product.themes.dark} />
        </div>
        <span className="pthemes-handle" aria-hidden="true">
          <i />
        </span>
        <span className="mono pthemes-tag pthemes-tag--l" aria-hidden="true">
          Claro
        </span>
        <span className="mono pthemes-tag pthemes-tag--d" aria-hidden="true">
          Escuro
        </span>
        <input
          type="range"
          min={0}
          max={100}
          step={0.5}
          value={x}
          onChange={(e) => setX(Number(e.target.value))}
          aria-label="Comparar o tema claro com o escuro"
          aria-valuetext={`${Math.round(x)}% do tema claro visível`}
        />
      </AppWindow>
    </div>
  );
}

/** Três celulares que sobem em velocidades diferentes. */
function Phones({ product }: { product: Product }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(reduced, () => {
        const phones = gsap.utils.toArray<HTMLElement>('.phone');
        phones.forEach((el, i) => {
          gsap.fromTo(
            el,
            { yPercent: [18, 6, 26][i] ?? 12 },
            {
              yPercent: [-6, -14, -2][i] ?? -6,
              ease: 'none',
              scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div className="pphones" ref={root}>
      {product.phones.map((p) => (
        <div key={p.src} className="phone">
          <img src={p.src} alt={p.alt} width={780} height={1688} loading="lazy" decoding="async" />
        </div>
      ))}
    </div>
  );
}

/** Seção completa do produto, depois do bloco "desafio e solução". */
export function ProductShowcase({ product }: { product: Product }) {
  return (
    <section id="tour" className="product" aria-labelledby="product-title">
      <div className="container">
        <header className="product-head">
          <p className="mono product-kicker reveal">Por dentro do produto</p>
          <h2 id="product-title" className="two-tone display-md reveal">
            <span className="tt-strong">{product.name}</span> <span className="tt-soft">em seis telas.</span>
          </h2>
          <p className="product-lead reveal">{product.tagline}</p>
          <dl className="product-numbers">
            {product.numbers.map((n, i) => (
              <div key={n.label} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <dt>{n.value}</dt>
                <dd>{n.label}</dd>
              </div>
            ))}
          </dl>
        </header>

        <Tour product={product} />

        <div className="product-split">
          <div className="product-split-copy">
            <p className="mono product-kicker reveal">Claro e escuro</p>
            <h2 className="two-tone display-sm reveal">
              <span className="tt-strong">Para o escritório</span> <span className="tt-soft">e para o fim do dia.</span>
            </h2>
            <p className="reveal">
              O tema segue o do sistema ou a escolha de cada pessoa. Arraste a linha para comparar as duas versões do
              mesmo dashboard.
            </p>
          </div>
          <Themes product={product} />
        </div>

        <div className="product-split product-split--phones">
          <div className="product-split-copy">
            <p className="mono product-kicker reveal">No celular</p>
            <h2 className="two-tone display-sm reveal">
              <span className="tt-strong">Instala como app.</span> <span className="tt-soft">Abre na visita ao cliente.</span>
            </h2>
            <p className="reveal">
              O Kairos CRM pode ser instalado no celular e no computador, com ícone na tela inicial e tela cheia. No
              toque, o teclado fecha ao rolar e as janelas prendem a página de trás.
            </p>
          </div>
          <Phones product={product} />
        </div>

        <div className="product-modules">
          <h2 className="two-tone display-sm reveal">
            <span className="tt-strong">Todos os módulos</span>
          </h2>
          <div className="pmod-grid">
            {product.modules.map((g, gi) => (
              <section key={g.group} className="pmod reveal" style={{ transitionDelay: `${gi * 60}ms` }}>
                <h3 className="mono pmod-group">{g.group}</h3>
                <ul>
                  {g.items.map((it) => (
                    <li key={it.title}>
                      <strong>{it.title}</strong>
                      <span>{it.text}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="d-cta product-cta reveal">
            <p>Quer ver o {product.name} com os dados da sua empresa? Mostramos o sistema numa conversa rápida.</p>
            <LinkButton
              href={whatsappLink(`Olá! Quero conhecer o ${product.name}.`)}
              icon={<WhatsAppIcon size={18} />}
              variant="light"
            >
              Agendar demonstração
            </LinkButton>
          </div>
          <p className="product-note">
            Prints do sistema em modo de demonstração: nomes de empresas prospectadas e telefones são fictícios.
          </p>
        </div>
      </div>
    </section>
  );
}
