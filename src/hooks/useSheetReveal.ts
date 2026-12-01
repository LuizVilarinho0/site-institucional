import { useEffect } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';

/**
 * Transição entre seções: cada bloco escuro (.sheet) entra mais estreito, com cantos bem
 * arredondados, e se abre até a largura total enquanto sobe na tela. Ligado à rolagem (scrub),
 * então acompanha o dedo ou a roda do mouse. Desligado com "reduzir movimento".
 */
export function useSheetReveal(page = ''): void {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const sheets = gsap.utils.toArray<HTMLElement>('.sheet');
      sheets.forEach((sheet) => {
        const radius = parseFloat(getComputedStyle(sheet).borderTopLeftRadius) || 28;
        gsap.fromTo(
          sheet,
          { clipPath: 'inset(0% 7% 0% 7% round 72px)', y: 60 },
          {
            clipPath: `inset(0% 0% 0% 0% round ${radius}px)`,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: sheet, start: 'top bottom', end: 'top 30%', scrub: true },
          },
        );
      });
      ScrollTrigger.refresh();
    });
    return () => mm.revert();
  }, [page]);
}
