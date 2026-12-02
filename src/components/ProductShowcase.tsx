import { useRef, useState } from 'react';
import { type PhoneShot, type Product, type Shot, whatsappLink } from '../data/content';
import { gsap, onEnter, SCROLL_MOTION, ScrollTrigger, TOUCH_MOTION, useGSAP } from '../lib/gsap';
import { ArrowIcon, CheckIcon, WhatsAppIcon } from './Icons';
import { LinkButton } from './ui';

const reduced = '(prefers-reduced-motion: no-preference)';

/** Moldura de janela de aplicativo em volta de um print (só os três pontos, sem legenda). */
function AppWindow({ children }: { children: React.ReactNode }) {
  return (
    <div className="appwin">
      <div className="appwin-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="appwin-screen">{children}</div>
    </div>
  );
}

/** Celular com moldura fina, ilha e barra de status no tom da tela (clara ou escura). */
export function Phone({ shot, className, eager }: { shot: PhoneShot; className?: string; eager?: boolean }) {
  return (
    <figure className={`phone phone--${shot.theme}${className ? ` ${className}` : ''}`}>
      <div className="phone-screen">
        <span className="phone-status" aria-hidden="true">
          <b>9:41</b>
          <i className="phone-island" />
          <span className="phone-icons">
            <i />
            <i />
            <i />
          </span>
        </span>
        <img
          src={shot.src}
          alt={shot.alt}
          width={780}
          height={1688}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
    </figure>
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
      });
      mm.add(SCROLL_MOTION, () => {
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
        <AppWindow>
          <ShotImg shot={product.themes.dark} eager />
        </AppWindow>
      </div>
      <div className="pstage-phone">
        <Phone shot={product.phones[0]} eager />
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
      mm.add(`${SCROLL_MOTION} and (min-width: 961px)`, () => {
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
              <AppWindow>
                <ShotImg shot={t.shot} />
              </AppWindow>
            </div>
          </section>
        ))}
      </div>
      <div className="ptour-sticky" aria-hidden="true">
        <AppWindow>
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
      <AppWindow>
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

/** Palco escuro com três celulares (claro, escuro, claro) que sobem de dentro dele ao rolar. */
function Phones({ product }: { product: Product }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(SCROLL_MOTION, () => {
        const phones = gsap.utils.toArray<HTMLElement>('.pphones .phone');
        phones.forEach((el, i) => {
          gsap.fromTo(
            el,
            { yPercent: [22, 14, 22][i] ?? 18, rotation: [-4, 0, 4][i] ?? 0 },
            {
              yPercent: [6, 0, 6][i] ?? 4,
              rotation: [-4, 0, 4][i] ?? 0,
              ease: 'none',
              scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: true },
            },
          );
        });
      });
      // Toque: os celulares sobem uma vez ao aparecer, já na inclinação final.
      mm.add(TOUCH_MOTION, () => {
        const phones = gsap.utils.toArray<HTMLElement>('.pphones .phone');
        phones.forEach((el, i) => gsap.set(el, { rotation: [-4, 0, 4][i] ?? 0, yPercent: [6, 0, 6][i] ?? 4 }));
        gsap.from(phones, {
          yPercent: '+=18',
          duration: 1.3,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: onEnter(root.current, 'top 80%'),
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div className="pphones" ref={root}>
      {product.phones.map((p) => (
        <Phone key={p.src} shot={p} />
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
          <p className="mono product-kicker reveal">Por dentro do sistema</p>
          <h2 id="product-title" className="two-tone display-md reveal">
            <span className="tt-strong">{product.name}</span> <span className="tt-soft">no dia a dia.</span>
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
              O Kairos CRM instala no celular como um app, com ícone na tela inicial. Na visita, o vendedor vê o
              histórico do cliente, registra o contato e confere a meta sem abrir o computador, no tema claro ou escuro.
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
            <p>
              Teste o {product.name} agora, sem cadastro: são 10 minutos com dados fictícios. Ou marque uma conversa e
              mostramos o sistema com a realidade da sua empresa.
            </p>
            <div className="d-cta-actions">
              <LinkButton href={product.demoUrl} icon={<ArrowIcon />} variant="light">
                Testar a demonstração
              </LinkButton>
              <LinkButton
                href={whatsappLink(`Olá! Quero conhecer o ${product.name}.`)}
                icon={<WhatsAppIcon size={18} />}
                variant="glass"
              >
                Agendar uma conversa
              </LinkButton>
            </div>
          </div>
          <p className="product-note">
            Prints do sistema em modo de demonstração: nomes de empresas prospectadas e telefones são fictícios.
          </p>
        </div>
      </div>
    </section>
  );
}
