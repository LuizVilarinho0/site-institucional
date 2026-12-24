import { useRef } from 'react';
import { type Case, type Product, whatsappLink } from '../data/content';
import { gsap, SCROLL_MOTION, useGSAP } from '../lib/gsap';
import { KairosDrop } from './Brand';
import { IPhone, MacBook, openLid, ShotImg } from './Devices';
import { ArrowIcon, WhatsAppIcon } from './Icons';
import { LinkButton } from './ui';

/**
 * Topo da página de venda: a promessa em letras grandes, o MacBook que abre com o painel e o iPhone
 * da empresa recebendo os avisos (respostas dos clientes ou mensagens da equipe).
 */
export function SalesHero({ product, cta }: { product: Product; cta: NonNullable<Case['link']> }) {
  const root = useRef<HTMLElement>(null);
  const s = product.sales!;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.from('.shero-word > span', { yPercent: 115, duration: 1.2, stagger: 0.05 }, 0.05)
          .from('.shero-brand, .shero-lead, .shero-actions, .shero-price', { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.07 }, 0.4)
          .from('.shero-mac', { y: 90, autoAlpha: 0, duration: 1.1 }, 0.45)
          .add(openLid('.shero-mac .mac'), 0.6)
          .from('.shero-phone', { yPercent: 40, autoAlpha: 0, duration: 1.3 }, 1.5);
        // Cada resposta empurra as anteriores para baixo e o aparelho vibra de leve.
        gsap.utils.toArray<HTMLElement>('.ios-notif').reverse().forEach((el, i) => {
          const at = 2.5 + i * 1.15;
          tl.from(el, { height: 0, marginBottom: 0, duration: 0.55, ease: 'power3.out' }, at)
            .from(el.firstElementChild, { scale: 0.8, y: -24, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.5)' }, at)
            .fromTo('.shero-phone .phone', { x: 0 }, { x: 3, duration: 0.05, repeat: 5, yoyo: true, ease: 'none' }, at + 0.1);
        });
      });
      mm.add(SCROLL_MOTION, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '.shero-stage', start: 'top 45%', end: 'bottom top', scrub: true } })
          .to('.shero-mac .mac', { scale: 1.07, yPercent: -3, ease: 'none' }, 0)
          .to('.shero-phone .phone', { yPercent: -14, ease: 'none' }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <header ref={root} className={`shero ${s.headline.length > 2 ? 'shero--long' : ''}`} data-tone="dark">
      <div className="container shero-copy">
        <p className="shero-brand">
          <KairosDrop height={20} />
          {product.name}
        </p>
        <h1 className="shero-title">
          {s.headline.map((line) => (
            <span key={line} className="shero-line">
              {line.split(' ').map((w, i, all) => (
                <span key={w}>
                  <span className="shero-word">
                    <span>{w}</span>
                  </span>
                  {i < all.length - 1 && ' '}
                </span>
              ))}{' '}
            </span>
          ))}
        </h1>
        <p className="shero-lead">{s.lead}</p>
        <div className="shero-actions">
          <LinkButton href={cta.href} icon={product.demoUrl ? <ArrowIcon /> : <WhatsAppIcon size={18} />} size="lg" variant="light">
            {cta.label}
          </LinkButton>
          {product.offer ? (
            <LinkButton href={whatsappLink(product.offer.message)} icon={<WhatsAppIcon size={18} />} size="lg" variant="glass">
              Pedir uma proposta
            </LinkButton>
          ) : (
            <LinkButton href="#planos" size="lg" variant="glass">
              Ver planos
            </LinkButton>
          )}
        </div>
        <p className="shero-price">{s.price}</p>
      </div>

      <div className="shero-stage">
        <div className="shero-mac">
          <MacBook title={product.name} clock="10:24">
            <ShotImg shot={s.shot ?? product.tour[0].shot} eager />
          </MacBook>
        </div>
        <div className="shero-phone">
          <IPhone tone="dark" time="" className="phone--lock">
            <div className="ios-lock">
              <img className="ios-wall" src={s.wallpaper} alt="" />
              <p className="ios-date">Quarta-feira, 16 de dezembro</p>
              <p className="ios-clock">10:24</p>
              <ul className="ios-notifs" aria-label={s.repliesLabel}>
                {/* A mais nova fica em cima; na animação, elas chegam da última para a primeira. */}
                {s.replies.map((r) => (
                  <li key={r.from} className="ios-notif">
                    <div>
                      <span className={`ios-appicon ios-appicon--${s.repliesApp}`} aria-hidden="true">
                        {s.repliesApp === 'kairos' ? <KairosDrop height={24} /> : <WhatsAppIcon size={24} />}
                      </span>
                      <p>
                        <b>{r.from}</b>
                        <time>{r.when}</time>
                        <span>{r.text}</span>
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </IPhone>
        </div>
      </div>
    </header>
  );
}
