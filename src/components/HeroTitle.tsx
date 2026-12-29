import { gsap } from '../lib/gsap';

/** Título grande do topo escuro: cada palavra sobe de dentro da própria máscara. */
export function HeroTitle({ lines }: { lines: string[] }) {
  return (
    <h1 className="shero-title">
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
    </h1>
  );
}

/** Entrada do topo: título, textos e, por último, a demonstração (quando a página tem uma). */
export function heroEntrance() {
  const tl = gsap
    .timeline({ defaults: { ease: 'expo.out' } })
    .from('.shero-word > span', { yPercent: 115, duration: 1.2, stagger: 0.05 }, 0.05)
    .from('.shero-brand, .shero-lead, .shero-actions, .shero-price', { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.07 }, 0.4)
    .from(gsap.utils.toArray('.shero-photo img'), { scale: 1.08, duration: 2.4, ease: 'power3.out' }, 0);
  if (document.querySelector('.shero-demo')) tl.from('.shero-demo', { y: 90, autoAlpha: 0, duration: 1.1 }, 0.55);
  return tl;
}
