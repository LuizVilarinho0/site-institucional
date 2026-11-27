import Lenis from 'lenis';
import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';

/** Instância global, usada para pausar a rolagem com o modal aberto e para navegar por âncoras. */
export let lenis: Lenis | null = null;

export function scrollToHash(hash: string): void {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  if (lenis) lenis.scrollTo(target, { offset: -24, duration: 1.4 });
  else target.scrollIntoView({ behavior: 'smooth' });
}

/** Rolagem suave (Lenis). Desligada com prefers-reduced-motion. Os cliques em links ficam em useRouteScroll. */
export function useSmoothScroll(): void {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      // O relógio do GSAP move o Lenis, e cada rolagem atualiza o ScrollTrigger: tudo no mesmo quadro.
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(tick);
        lenis?.destroy();
        lenis = null;
      };
    }
  }, []);
}
