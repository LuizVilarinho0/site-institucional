import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Registro único dos plugins, antes de qualquer animação.
gsap.registerPlugin(useGSAP, ScrollTrigger, Flip);

// No celular, a barra de endereço some e volta ao rolar e muda a altura da tela. Sem isto, cada
// mudança recalcula todas as animações de rolagem no meio do gesto (engasgo no iPhone).
ScrollTrigger.config({ ignoreMobileResize: true });

/**
 * Animações presas à rolagem (scrub, parallax): só no computador, com mouse ou trackpad.
 *
 * No iPhone a rolagem corre por conta própria, fora do JavaScript, e o script só alcança a
 * posição um quadro depois. Tudo que acompanha a rolagem fica tremendo atrás do dedo.
 */
export const SCROLL_MOTION = '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)';

/** Textos do topo só entram animados em tela grande (ver introText, em HeroTitle.tsx). Igual ao corte do CSS. */
export const INTRO_TEXT = '(min-width: 701px)';

/** Telas de toque: cada bloco entra uma vez, com animação de tempo fixo, sem seguir a rolagem. */
export const TOUCH_MOTION =
  '(prefers-reduced-motion: no-preference) and (hover: none), (prefers-reduced-motion: no-preference) and (pointer: coarse)';

/** Dispara uma animação uma vez, quando o elemento entra na tela. */
export const onEnter = (trigger: gsap.DOMTarget, start = 'top 85%') => ({ trigger, start, once: true }) as ScrollTrigger.Vars;

export { Flip, gsap, ScrollTrigger, useGSAP };
