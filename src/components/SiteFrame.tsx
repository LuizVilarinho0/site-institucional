import { useRef, type KeyboardEvent, type PointerEvent } from 'react';
import type { Site } from '../data/content';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { ArrowIcon } from './Icons';

/** Velocidade da rolagem automática, em pixels por segundo. */
const SPEED = 420;

/**
 * A página inteira de um site numa moldura que rola por dentro.
 * Mouse: a página desce sozinha com o cursor em cima, e dá para arrastar. A roda continua rolando a nossa página.
 * Toque: arrasta com o dedo. Ao aparecer, a moldura dá um pequeno passo para mostrar que rola.
 * Teclado: setas, Page Up, Page Down, Home e End.
 */
export function SiteFrame({ site, device }: { site: Site; device: 'desktop' | 'mobile' }) {
  const box = useRef<HTMLDivElement>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const drag = useRef<{ y: number; top: number } | null>(null);
  const shot = site[device];

  const go = (to: number, duration: number, ease = 'power2.out') => {
    tween.current?.kill();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) box.current!.scrollTop = to;
    else tween.current = gsap.to(box.current, { scrollTop: to, duration, ease });
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference) and (hover: none)', () => {
        const st = ScrollTrigger.create({
          trigger: box.current,
          start: 'center 72%',
          once: true,
          onEnter: () => {
            if (!box.current!.scrollTop) tween.current = gsap.to(box.current, { scrollTop: 170, duration: 0.9, ease: 'power2.inOut', yoyo: true, repeat: 1 });
          },
        });
        return () => st.kill();
      });
      return () => {
        tween.current?.kill();
        mm.revert();
      };
    },
    { scope: box },
  );

  const mouse = (e: PointerEvent) => e.pointerType === 'mouse';
  const enter = (e: PointerEvent) => {
    if (!mouse(e) || drag.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = box.current!;
    const end = el.scrollHeight - el.clientHeight;
    go(end, (end - el.scrollTop) / SPEED, 'sine.inOut');
  };
  const leave = (e: PointerEvent) => {
    if (mouse(e) && !drag.current) go(0, 1.1, 'power3.inOut');
  };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    tween.current?.kill();
    if (!mouse(e) || e.button !== 0) return;
    drag.current = { y: e.clientY, top: box.current!.scrollTop };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (drag.current) box.current!.scrollTop = drag.current.top - (e.clientY - drag.current.y) * 1.6;
  };
  const up = () => {
    drag.current = null;
  };
  const key = (e: KeyboardEvent) => {
    const el = box.current!;
    const page = el.clientHeight * 0.85;
    const step = { ArrowDown: 140, ArrowUp: -140, PageDown: page, PageUp: -page, Home: -1e6, End: 1e6 }[e.key];
    if (!step) return;
    e.preventDefault();
    go(Math.max(0, Math.min(el.scrollHeight - el.clientHeight, el.scrollTop + step)), 0.5);
  };

  return (
    <figure className={`sframe sframe--${device}`}>
      <div
        ref={box}
        className="sframe-page"
        tabIndex={0}
        role="group"
        aria-label={`Site ${site.name} ${device === 'desktop' ? 'no computador' : 'no celular'}. Use as setas para rolar.`}
        onPointerEnter={enter}
        onPointerLeave={leave}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
      >
        <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" draggable={false} />
      </div>
      <figcaption>
        {device === 'desktop' ? (
          <>
            <strong>{site.name}</strong>
            <a href={site.url} target="_blank" rel="noopener noreferrer">
              Abrir o site <ArrowIcon size={16} />
            </a>
          </>
        ) : (
          <span>No celular</span>
        )}
      </figcaption>
    </figure>
  );
}

/** O mesmo site no computador e no celular, lado a lado. */
export function SiteShowcase({ items }: { items: Site[] }) {
  return (
    <ul className="showcase">
      {items.map((s) => (
        <li key={s.url} className="reveal">
          <div className="showcase-frames">
            <SiteFrame site={s} device="desktop" />
            <SiteFrame site={s} device="mobile" />
          </div>
          <p className="showcase-text">{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
