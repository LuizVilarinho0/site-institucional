import { useEffect } from 'react';
import { gsap, ScrollTrigger, SCROLL_MOTION } from '../lib/gsap';

/**
 * Transição entre seções: cada bloco escuro (.sheet) entra mais estreito, com cantos bem
 * arredondados, e se abre até a largura total enquanto sobe na tela. Ligado à rolagem (scrub),
 * então acompanha a roda do mouse.
 *
 * Só no computador. Em tela de toque o bloco fica parado: um bloco do tamanho da tela andando
 * atrás do dedo é justamente o que mais treme no iPhone.
 */
export function useSheetReveal(page = ''): void {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(`${SCROLL_MOTION} and (min-width: 961px)`, () => {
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
