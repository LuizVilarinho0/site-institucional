import { type ReactNode, useRef } from 'react';
import { type Case, whatsappLink } from '../data/content';
import { gsap, onEnter, useGSAP } from '../lib/gsap';
import { NextLink, RelatedCases } from '../pages/detail';
import { KairosDrop } from './Brand';
import { Contact } from './Contact';
import { heroEntrance, HeroTitle } from './HeroTitle';
import { ArrowIcon, WhatsAppIcon } from './Icons';
import { ProductFaq } from './ProductShowcase';
import { LinkButton } from './ui';

export type SalesPageProps = {
  brand: string;
  headline: string[];
  lead: string;
  cta: { label: string; message: string };
  /** Segundo botão do topo. */
  second: { label: string; href: string };
  /** Demonstração do topo, em que o visitante mexe. */
  demo: ReactNode;
  demoNote?: string;
  /** Seções próprias da página, logo depois do topo. */
  children?: ReactNode;
  steps?: { title: string; items: [title: string, text: string][] };
  faq?: { q: string; a: string }[];
  offer: { title: string; text: string; note?: string };
  related: { title: string; items: Case[] };
  next: { label: string; title: string; href: string };
};

/** Esqueleto das páginas de serviço e de trabalho: promessa, demonstração, seções próprias e convite. */
export function SalesPage(p: SalesPageProps) {
  const root = useRef<HTMLElement>(null);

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
      <header className="shero shero--demo" data-tone="dark">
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
            <ol className="outcomes start-steps">
              {p.steps.items.map(([t, text], i) => (
                <li key={t} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                  <h3>{t}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <div className="container">
        {p.faq && <ProductFaq items={p.faq} />}
        <section className="offer reveal" aria-labelledby="offer-title">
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
