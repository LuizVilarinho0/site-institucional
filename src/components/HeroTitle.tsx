import { gsap, INTRO_TEXT } from '../lib/gsap';
import { KairosDrop } from './Brand';

/**
 * Topo escuro: o nome da página e a frase em letras grandes, cada palavra subindo da própria máscara. Os
 * dois ficam no mesmo h1, para o Google ler do que a página trata, e não só a frase.
 */
export function HeroTitle({ label, lines }: { label: string; lines: string[] }) {
  return (
    <h1 className="shero-h1">
      <span className="shero-brand">
        <KairosDrop height={20} />
        {label}
      </span>{' '}
      <span className="shero-title">
      {lines.map((line) => (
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
      </span>
    </h1>
  );
}

/**
 * Textos do topo entrando, só em tela grande. No celular eles já chegam prontos com o HTML: esperar o
 * JavaScript para mostrar a promessa custaria segundos numa internet lenta, e quem vem de anúncio desiste.
 */
export function introText(tl: gsap.core.Timeline) {
  if (!window.matchMedia(INTRO_TEXT).matches) return;
  tl.from('.shero-word > span', { yPercent: 115, duration: 1.2, stagger: 0.05 }, 0.05).from(
    '.shero-brand, .shero-lead, .shero-actions, .shero-copy .shero-price',
    { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.07 },
    0.4,
  );
}

/** Entrada do topo: título, textos e, por último, a demonstração (quando a página tem uma). */
export function heroEntrance() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  introText(tl);
  tl.from(gsap.utils.toArray('.shero-photo img'), { scale: 1.08, duration: 2.4, ease: 'power3.out' }, 0);
  if (document.querySelector('.shero-demo')) tl.from('.shero-demo', { y: 90, autoAlpha: 0, duration: 1.1 }, 0.55);
  return tl;
}
