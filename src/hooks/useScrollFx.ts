import { useEffect } from 'react';
import { SCROLL_MOTION } from '../lib/gsap';

/**
 * Efeitos ligados à rolagem, num único laço de requestAnimationFrame:
 *
 * - [data-progress="pin"]  --p vai de 0 a 1 enquanto o conteúdo sticky do elemento fica preso na tela.
 * - [data-progress="view"] --p vai de 0 (entrando por baixo) a 1 (centro do elemento no centro da tela).
 * - [data-speed]           parallax vertical (ex.: data-speed="0.15").
 * - .reveal                ganha .is-visible ao entrar na tela (uma vez).
 *
 * Em tela de toque não há laço nenhum: o --p vai de 0 a 1 de uma vez quando o bloco aparece
 * (com transição no CSS) e o parallax fica parado. No iPhone a rolagem anda sozinha e o script
 * chega um quadro atrasado, então o que segue a rolagem treme.
 *
 * Recebe a página atual para recomeçar quando o conteúdo muda de rota.
 */
export function useScrollFx(page = ''): void {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
    root.classList.add('fx');

    const io =
      'IntersectionObserver' in window && !reduce
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-visible');
                  io?.unobserve(entry.target);
                }
              }
            },
            { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
          )
        : null;
    reveals.forEach((el) => io?.observe(el));

    if (reduce) return () => io?.disconnect();

    if (!window.matchMedia(SCROLL_MOTION).matches) {
      root.classList.add('fx-touch');
      const items = Array.from(document.querySelectorAll<HTMLElement>('[data-progress]'));
      const enter = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            (entry.target as HTMLElement).style.setProperty('--p', '1');
            enter.unobserve(entry.target);
          }
        },
        { rootMargin: '0px 0px -15% 0px' },
      );
      items.forEach((el) => {
        el.style.setProperty('--p', '0');
        enter.observe(el);
      });
      return () => {
        io?.disconnect();
        enter.disconnect();
        root.classList.remove('fx-touch');
      };
    }

    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    let frame = 0;
    let ticking = false;

    // Os elementos são buscados uma vez por página, não a cada quadro.
    const progress = Array.from(document.querySelectorAll<HTMLElement>('[data-progress]'));
    const speeds = Array.from(document.querySelectorAll<HTMLElement>('[data-speed]'));
    // Último valor escrito em cada elemento: se não mudou, não escreve (evita recalcular o estilo).
    const last = new Map<string, string>();
    const keyOf = new Map<HTMLElement, number>();
    const key = (el: HTMLElement, prop: string) => {
      if (!keyOf.has(el)) keyOf.set(el, keyOf.size);
      return `${keyOf.get(el)}${prop}`;
    };

    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      // Primeiro todas as leituras, depois todas as escritas: ler o layout depois de escrever
      // obriga o navegador a recalcular a página no meio do quadro (pesado no celular).
      const writes: [HTMLElement, string, string][] = [];

      for (const el of progress) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        // "pin": 0 → 1 durante a fase em que o conteúdo fixo (sticky) fica parado na tela.
        const p =
          el.dataset.progress === 'pin'
            ? clamp(-r.top / Math.max(1, r.height - vh))
            : clamp((vh - r.top) / (vh / 2 + r.height / 2));
        writes.push([el, '--p', p.toFixed(3)]);
      }

      for (const el of speeds) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const speed = Number(el.dataset.speed) || 0;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        writes.push([el, '--py', `${(-offset).toFixed(1)}px`]);
      }

      for (const [el, prop, value] of writes) {
        const k = key(el, prop);
        if (last.get(k) === value) continue;
        last.set(k, value);
        el.style.setProperty(prop, value);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      io?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // Refaz a busca dos elementos a cada página nova.
  }, [page]);
}
