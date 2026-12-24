import { type ReactNode, type RefObject } from 'react';
import { CaseCover } from '../components/CaseCover';
import { ArrowIcon } from '../components/Icons';
import { caseUrl } from '../components/Results';
import { type Case } from '../data/content';
import { gsap, SCROLL_MOTION, useGSAP } from '../lib/gsap';

export const unitLabel = {
  commerce: 'E-commerce',
  tech: 'Desenvolvimento',
} as const;

/** Entrada da página (texto sobe, imagem abre de baixo para cima) e parallax da imagem ao rolar. */
export function useDetailMotion(scope: RefObject<HTMLElement>, key: string) {
  useGSAP(
    () => {
      // As páginas de venda têm o próprio topo, com a própria entrada (SalesHero).
      if (!scope.current?.querySelector('.dhero')) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.from('.crumbs, .dhero-kicker', {
          y: 16,
          autoAlpha: 0,
          duration: 0.9,
          stagger: 0.06,
        })
          .from('.dhero-title-inner', { yPercent: 110, duration: 1.3 }, 0.1)
          .from('.dhero-side > *', { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.35);

        // Só os trabalhos com print real ou produto têm imagem no topo.
        if (!scope.current?.querySelector('.dhero-media')) return;
        const desktop = window.matchMedia(SCROLL_MOTION).matches;
        // O recorte que abre a imagem redesenha a tela a cada quadro: no celular ela só sobe.
        if (desktop) {
          tl.from('.dhero-media-inner', { clipPath: 'inset(100% 0% 0% 0% round 28px)', duration: 1.5, ease: 'power4.inOut' }, 0.3);
        } else {
          tl.from('.dhero-media-inner', { y: 40, autoAlpha: 0, duration: 1.2 }, 0.3);
        }
        // O palco dos produtos (MacBook e iPhone) tem a própria animação.
        if (!scope.current.querySelector('.dhero-media-inner > img')) return;
        tl.from('.dhero-media-inner > img', { scale: 1.2, duration: 2 }, 0.3);

        // Parallax da imagem: só no computador (no iPhone treme atrás do dedo).
        if (!desktop) return;
        gsap.to('.dhero-media-inner > img', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.dhero-media',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope, dependencies: [key], revertOnUpdate: true },
  );
}

/** Topo das páginas internas: trilha, título grande, texto e ações ao lado e, quando houver, a imagem do trabalho. */
export function DetailHero({
  crumbs,
  kicker,
  title,
  side,
  media,
}: {
  crumbs: { label: string; href?: string }[];
  kicker: string;
  title: string;
  side: ReactNode;
  media?: ReactNode;
}) {
  return (
    <header className="dhero">
      <div className="container">
        <nav className="crumbs mono" aria-label="Você está em">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 && <span aria-hidden="true"> / </span>}
              {c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
        <div className="dhero-grid">
          <div>
            <p className="mono dhero-kicker">{kicker}</p>
            <h1 className="dhero-title">
              <span className="dhero-title-inner">{title}</span>
            </h1>
          </div>
          <div className="dhero-side">{side}</div>
        </div>
      </div>
      {media && (
        <div className="container dhero-media">
          <div className="dhero-media-inner">{media}</div>
        </div>
      )}
    </header>
  );
}

/** Grade de trabalhos relacionados, cada um levando à sua página. */
export function RelatedCases({ title, items }: { title: string; items: Case[] }) {
  if (!items.length) return null;
  return (
    <section className="related" aria-labelledby="related-title">
      <div className="container">
        <h2 id="related-title" className="two-tone display-md reveal">
          <span className="tt-strong">{title}</span>
        </h2>
        <ul className="rel-grid">
          {items.map((c, i) => (
            <li key={c.slug} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <a className="rel-card" href={caseUrl(c.slug)}>
                <div className="rel-cover">
                  <CaseCover cover={c.cover} />
                </div>
                <span className="mono rel-unit">{unitLabel[c.unit]}</span>
                <span className="rel-title">{c.title}</span>
                <span className="rel-client">{c.client}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Link grande para o próximo item (serviço ou trabalho). */
export function NextLink({ label, title, href }: { label: string; title: string; href: string }) {
  return (
    <div className="container">
      <a className="next-link reveal" href={href}>
        <span className="mono">{label}</span>
        <span className="next-title">
          {title}
          <ArrowIcon size={28} />
        </span>
      </a>
    </div>
  );
}
