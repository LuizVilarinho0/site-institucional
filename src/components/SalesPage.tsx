import { type ReactNode, useRef } from 'react';
import { asset, type Case, whatsappLink } from '../data/content';
import { gsap, onEnter, useGSAP } from '../lib/gsap';
import { NextLink, RelatedCases } from '../pages/detail';
import { KairosDrop } from './Brand';
import { Contact } from './Contact';
import { heroEntrance, HeroTitle } from './HeroTitle';
import { ArrowIcon, WhatsAppIcon } from './Icons';
import { ProductFaq } from './ProductShowcase';
import { LinkButton } from './ui';

/** Foto da pasta public/img/pessoas. */
export const foto = (nome: string, alt: string, centro?: string): Photo => ({ src: asset(`/img/pessoas/${nome}.webp`), alt, centro });
/** Foto do topo, com o corte próprio para celular. */
export const fotoTopo = (nome: string, alt: string): Photo => ({ ...foto(nome, alt), mobile: asset(`/img/pessoas/${nome}-celular.webp`) });

export type Photo = { src: string; alt: string; mobile?: string; /** Onde a pessoa está na foto, na horizontal (ex.: '78%'), para não sair do corte no celular. */ centro?: string };

export type SalesPageProps = {
  brand: string;
  headline: string[];
  lead: string;
  cta: { label: string; message: string };
  /** Segundo botão do topo. */
  second: { label: string; href: string };
  /** Foto de fundo do topo: o texto passa para a esquerda e a demonstração fica por cima dela. */
  photo?: Photo;
  /** Demonstração do topo, em que o visitante mexe. */
  demo: ReactNode;
  demoNote?: string;
  /** Seções próprias da página, logo depois do topo. */
  children?: ReactNode;
  steps?: { title: string; items: [title: string, text: string, photo?: Photo][] };
  faq?: { q: string; a: string }[];
  offer: { title: string; text: string; note?: string; photo?: Photo };
  related: { title: string; items: Case[] };
  next: { label: string; title: string; href: string };
};

/** Esqueleto das páginas de serviço e de trabalho: promessa, demonstração, seções próprias e convite. */
export function SalesPage(p: SalesPageProps) {
  const root = useRef<HTMLElement>(null);
  const stepPhotos = p.steps?.items.some((i) => i[2]);
  const longTitle = p.headline.some((l) => l.length > 14);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        heroEntrance();
        gsap.utils.toArray<HTMLElement>('.start-line').forEach((line) => {
          gsap.from(line, { scaleX: 0, duration: 1.6, ease: 'power2.inOut', scrollTrigger: onEnter(line) });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <article ref={root} className="detail detail--sales">
      <header className={`shero shero--demo ${p.photo ? 'shero--photo' : ''} ${p.photo && longTitle ? 'shero--long' : ''}`} data-tone="dark">
        {p.photo && (
          <picture className="shero-photo">
            {p.photo.mobile && <source media="(max-width: 700px)" srcSet={p.photo.mobile} />}
            <img src={p.photo.src} alt={p.photo.alt} width={1920} height={1280} {...{ fetchpriority: 'high' }} />
          </picture>
        )}
        <div className="container shero-copy">
          <p className="shero-brand">
            <KairosDrop height={20} />
            {p.brand}
          </p>
          <HeroTitle lines={p.headline} />
          <p className="shero-lead">{p.lead}</p>
          <div className="shero-actions">
            <LinkButton href={whatsappLink(p.cta.message)} icon={<WhatsAppIcon size={18} />} size="lg" variant="light">
              {p.cta.label}
            </LinkButton>
            <LinkButton
              href={p.second.href}
              icon={p.second.href.startsWith('http') ? <ArrowIcon /> : undefined}
              size="lg"
              variant="glass"
            >
              {p.second.label}
            </LinkButton>
          </div>
        </div>
        <div className="container shero-demo">
          {p.demo}
          {p.demoNote && <p className="shero-price">{p.demoNote}</p>}
        </div>
      </header>

      {p.children}

      {p.steps && (
        <section className="start" aria-labelledby="start-title">
          <div className="container">
            <h2 id="start-title" className="story-title reveal">
              {p.steps.title}
            </h2>
            <i className="start-line" aria-hidden="true" />
            <ol className={`outcomes start-steps ${stepPhotos ? 'start-steps--photo' : ''}`}>
              {p.steps.items.map(([t, text, photo], i) => (
                <li key={t} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                  {photo && <img src={photo.src} alt={photo.alt} width={800} height={1000} loading="lazy" decoding="async" />}
                  <h3>{t}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            {stepPhotos && <p className="photo-note">Fotos ilustrativas: as pessoas nesta página são modelos.</p>}
          </div>
        </section>
      )}

      <div className="container">
        {p.faq && <ProductFaq items={p.faq} />}
        <section className={`offer reveal ${p.offer.photo ? 'offer--photo' : ''}`} data-tone="dark" aria-labelledby="offer-title">
          {p.offer.photo && (
            <img className="offer-photo" style={p.offer.photo.centro ? { objectPosition: `${p.offer.photo.centro} 20%` } : undefined} src={p.offer.photo.src} alt={p.offer.photo.alt} width={1500} height={1000} loading="lazy" decoding="async" />
          )}
          <h2 id="offer-title">{p.offer.title}</h2>
          <p className="offer-text">{p.offer.text}</p>
          <div className="offer-actions">
            <LinkButton href={whatsappLink(p.cta.message)} icon={<WhatsAppIcon size={18} />} size="lg" variant="light">
              {p.cta.label}
            </LinkButton>
          </div>
          {p.offer.note && <p className="offer-note">{p.offer.note}</p>}
        </section>
      </div>

      <RelatedCases title={p.related.title} items={p.related.items} />
      <NextLink {...p.next} />
      <Contact />
    </article>
  );
}

/** O problema e o que fizemos, em dois blocos grandes. */
export function TwoSides({ before, after }: { before: string; after: string }) {
  return (
    <section className="proof" aria-label="O problema e a solução">
      <div className="container">
        <div className="proof-grid">
          <div className="proof-card side reveal">
            <h2>O problema</h2>
            <p>{before}</p>
          </div>
          <div className="proof-card side reveal">
            <h2>O que fizemos</h2>
            <p>{after}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
