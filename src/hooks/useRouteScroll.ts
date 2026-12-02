import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { ScrollTrigger } from '../lib/gsap';
import { lenis, scrollToHash } from './useSmoothScroll';

// No servidor (pré-renderização) o useLayoutEffect não roda e avisa; lá o useEffect, que também não roda.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Posição de rolagem de cada entrada do histórico, para o botão "voltar" retornar ao mesmo ponto.
const positions = new Map<string, number>();
let currentKey = '';

function jumpTo(y: number) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
}

/**
 * Navegação do site:
 * - links internos (<a href="/...">) trocam de página sem recarregar;
 * - âncoras (#secao ou /#secao na própria página) rolam suavemente;
 * - página nova começa no topo; "voltar" retorna à posição anterior;
 * - ao chegar com âncora (/#cases), rola até a seção depois que a página monta.
 */
export function useRouteScroll(): void {
  const location = useLocation();
  const navigate = useNavigate();
  const navType = useNavigationType();
  // Caminho atual sem o endereço base (o roteador já o remove).
  const pathRef = useRef(location.pathname);
  pathRef.current = location.pathname;

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  // Intercepta cliques em links internos.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const href = a.getAttribute('href') ?? '';

      if (href.startsWith('#')) {
        if (href === '#') return;
        e.preventDefault();
        scrollToHash(href);
        history.replaceState(history.state, '', href);
        return;
      }
      if (!href.startsWith('/') || href.startsWith('//')) return;

      e.preventDefault();
      const url = new URL(href, window.location.origin);
      if (url.pathname === pathRef.current) {
        if (url.hash) {
          scrollToHash(url.hash);
          history.replaceState(history.state, '', url.hash);
        } else if (lenis) lenis.scrollTo(0, { duration: 1.2 });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      navigate(url.pathname + url.hash);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  // Guarda a posição da página atual enquanto o usuário rola (usada pelo "voltar").
  useEffect(() => {
    const onScroll = () => positions.set(currentKey, window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ao trocar de página: posiciona a nova (topo, posição salva ou seção da âncora).
  useIsoLayoutEffect(() => {
    currentKey = location.key;
    const saved = positions.get(location.key);
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    // A página nova tem outra altura: o Lenis precisa recalcular antes de rolar.
    lenis?.resize();
    if (navType === 'POP' && saved !== undefined) {
      jumpTo(saved);
      // Imagens e fontes ainda podem mudar a altura logo depois: confirma a posição.
      later(() => {
        lenis?.resize();
        jumpTo(saved);
      }, 150);
    } else {
      jumpTo(0);
      if (location.hash) {
        later(() => {
          lenis?.resize();
          ScrollTrigger.refresh();
          scrollToHash(location.hash);
        }, 150);
      }
    }
    const r = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(r);
    };
  }, [location.pathname]); // eslint-disable-line react-hooks/exhaustive-deps
}
