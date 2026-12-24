import type { ReactNode } from 'react';
import type { PhoneShot, Shot } from '../data/content';
import { gsap } from '../lib/gsap';
import { KairosDrop } from './Brand';

/* Aparelhos desenhados em CSS. As medidas são proporcionais à largura do aparelho (cqw), então a
   moldura, a barra de menus e o relógio crescem e encolhem junto com a tela. */

/** MacBook de frente: tampa com recorte da câmera, barra de menus, navegador e a base. */
export function MacBook({
  title,
  clock = '10:20',
  className = '',
  children,
}: {
  /** Nome que aparece no endereço do navegador. */
  title: string;
  clock?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mac ${className}`}>
      <div className="mac-lid">
        <div className="mac-front">
          <div className="mac-display">
            <div className="mac-menubar" aria-hidden="true">
              <span className="mac-menu">
                <b>Navegador</b>
                <span>Arquivo</span>
                <span>Editar</span>
                <span>Visualizar</span>
                <span>Histórico</span>
              </span>
              <span className="mac-menu">
                <BatteryGlyph />
                <WifiGlyph />
                <span>{clock}</span>
              </span>
            </div>
            <div className="mac-browser" aria-hidden="true">
              <span className="mac-lights">
                <i />
                <i />
                <i />
              </span>
              <span className="mac-address">
                <svg viewBox="0 0 12 14" fill="currentColor">
                  <path d="M3 6V4.2a3 3 0 0 1 6 0V6h.6c.8 0 1.4.6 1.4 1.4v4.2c0 .8-.6 1.4-1.4 1.4H2.4C1.6 13 1 12.4 1 11.6V7.4C1 6.6 1.6 6 2.4 6H3Zm1.3 0h3.4V4.2a1.7 1.7 0 0 0-3.4 0V6Z" />
                </svg>
                {title}
              </span>
              <span className="mac-tools">
                <i />
                <i />
              </span>
            </div>
            <div className="mac-page">{children}</div>
            <i className="mac-sleep" aria-hidden="true" />
          </div>
          <i className="mac-notch" aria-hidden="true" />
        </div>
        <div className="mac-back" aria-hidden="true">
          <KairosDrop height={64} fill="currentColor" />
        </div>
      </div>
      <div className="mac-base" aria-hidden="true">
        <span className="mac-shut" />
        <i />
      </div>
    </div>
  );
}

const PERSPECTIVE = 1900; // a mesma do .mac no CSS

function parts(target: gsap.DOMTarget) {
  const macs = gsap.utils.toArray<HTMLElement>(target as string);
  const find = (sel: string) => macs.map((m) => m.querySelector<HTMLElement>(sel)!);
  const lids = find('.mac-lid');
  // Tampa fechada é a tampa vista de perfil: o ângulo em que ela aponta para o olho de quem vê, que
  // muda com o tamanho do aparelho. Além dele, as costas apareceriam por baixo da base.
  const shut = (k: number) => {
    const eye = lids[k].offsetTop + lids[k].offsetHeight - macs[k].offsetHeight * 0.12;
    return -(Math.atan(PERSPECTIVE / eye) * 180) / Math.PI;
  };
  return { lids, sleeps: find('.mac-sleep'), blades: find('.mac-shut'), shut };
}

/** Apaga a tela e fecha a tampa dos MacBooks encontrados. */
export function closeLid(target: gsap.DOMTarget, vars: gsap.TimelineVars = {}) {
  const { lids, sleeps, blades, shut } = parts(target);
  return gsap
    .timeline(vars)
    .fromTo(lids, { rotateX: 0 }, { rotateX: shut, duration: 1.4, ease: 'power2.inOut' }, 0)
    .fromTo(sleeps, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.in' }, 0.35)
    .fromTo(blades, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: 'none' }, 1.2);
}

/** Abre a tampa e acende a tela dos MacBooks encontrados. Devolve a linha do tempo. */
export function openLid(target: gsap.DOMTarget, vars: gsap.TimelineVars = {}) {
  const { lids, sleeps, blades, shut } = parts(target);
  return gsap
    .timeline(vars)
    .fromTo(lids, { rotateX: shut }, { rotateX: 0, duration: 1.7, ease: 'power3.inOut' }, 0)
    .fromTo(blades, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: 'none' }, 0.25)
    .fromTo(sleeps, { opacity: 1 }, { opacity: 0, duration: 0.8, ease: 'power1.out' }, 1);
}

function SignalGlyph() {
  return (
    <svg className="gl-signal" viewBox="0 0 18 12" fill="currentColor">
      <rect x="0" y="8" width="3" height="4" rx="0.9" />
      <rect x="5" y="5.6" width="3" height="6.4" rx="0.9" />
      <rect x="10" y="3" width="3" height="9" rx="0.9" />
      <rect x="15" y="0" width="3" height="12" rx="0.9" />
    </svg>
  );
}

function WifiGlyph() {
  return (
    <svg className="gl-wifi" viewBox="0 0 17 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="butt">
      <path d="M1.2 4.4a10.4 10.4 0 0 1 14.6 0" />
      <path d="M3.9 7.2a6.5 6.5 0 0 1 9.2 0" />
      <path d="M8.5 11.8 6.3 9.5a3.1 3.1 0 0 1 4.4 0Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function BatteryGlyph() {
  return (
    <svg className="gl-battery" viewBox="0 0 27 13" fill="none">
      <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" stroke="currentColor" opacity="0.4" />
      <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fill="currentColor" opacity="0.5" />
      <rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor" />
    </svg>
  );
}

/** iPhone: aro de titânio, botões laterais, ilha, barra de status e indicador de início. */
export function IPhone({
  tone = 'light',
  bar,
  time = '9:41',
  className = '',
  children,
}: {
  tone?: 'light' | 'dark';
  /** Cor atrás da barra de status: a mesma do topo do aplicativo aberto. */
  bar?: string;
  time?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`phone phone--${tone} ${className}`}>
      <i className="phone-btn phone-btn--acao" aria-hidden="true" />
      <i className="phone-btn phone-btn--mais" aria-hidden="true" />
      <i className="phone-btn phone-btn--menos" aria-hidden="true" />
      <i className="phone-btn phone-btn--lado" aria-hidden="true" />
      <div className="phone-body">
        <div className="phone-screen" style={bar ? { background: bar } : undefined}>
          <div className="phone-app">{children}</div>
          <div className="phone-status" aria-hidden="true">
            <b>{time}</b>
            <span>
              <SignalGlyph />
              <WifiGlyph />
              <BatteryGlyph />
            </span>
          </div>
          <i className="phone-island" aria-hidden="true" />
          <i className="phone-home" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

/** iPhone com um print do sistema aberto. */
export function Phone({ shot, className, eager }: { shot: PhoneShot; className?: string; eager?: boolean }) {
  return (
    <IPhone tone={shot.theme} bar={shot.bar} className={className} time={shot.time}>
      <img
        className="phone-shot"
        src={shot.src}
        alt={shot.alt}
        width={780}
        height={shot.height ?? 1688}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    </IPhone>
  );
}

export function ShotImg({ shot, eager, className }: { shot: Shot; eager?: boolean; className?: string }) {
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
