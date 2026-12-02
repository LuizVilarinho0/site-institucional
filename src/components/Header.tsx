import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { company, nav } from '../data/content';
import { Logo } from './Brand';
import { lenis } from '../hooks/useSmoothScroll';
import { SplitText } from './ui';

/** Diz se o que está atrás do ponto (x, y) é claro, olhando o primeiro fundo não transparente. */
function isLightBehind(x: number, y: number): boolean {
  const stack = document.elementsFromPoint(x, y);
  for (const el of stack) {
    if (el.closest('.nav, .menu')) continue;
    // Seções que declaram o próprio tom (o topo escuro ainda entrando na tela, por exemplo).
    const toned = el.closest('[data-tone]');
    if (toned) return toned.getAttribute('data-tone') === 'light';
    let node: Element | null = el;
    while (node) {
      const bg = getComputedStyle(node).backgroundColor;
      const m = bg.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
      if (m && (m[4] === undefined || Number(m[4]) > 0.5)) {
        const [r, g, b] = [m[1], m[2], m[3]].map(Number);
        return 0.299 * r + 0.587 * g + 0.114 * b > 150;
      }
      node = node.parentElement;
    }
    return true;
  }
  return false;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [light, setLight] = useState(false);
  const { pathname } = useLocation();

  // Esconde o menu ao rolar para baixo e mostra ao rolar para cima.
  // O vidro troca de tom conforme o fundo que passa por trás (claro ou escuro).
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    let lastCheck = 0;
    let trailing = 0;
    const check = () => {
      frame = 0;
      lastCheck = performance.now();
      // Amostra no centro: é onde fica o vidro, e lá o bloco escuro já aparece mesmo durante a transição.
      setLight(isLightBehind(window.innerWidth / 2, 40));
    };
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 240 && y > last + 4);
      if (y < last - 4 || y < 240) setHidden(false);
      last = y;
      // O tom do fundo muda devagar: conferir a cada 120 ms basta e poupa o celular.
      if (!frame && performance.now() - lastCheck > 120) frame = requestAnimationFrame(check);
      // E uma última conferida quando a rolagem para.
      window.clearTimeout(trailing);
      trailing = window.setTimeout(check, 160);
    };
    check();
    // As animações de entrada mexem no que fica atrás do menu: confere de novo enquanto a página assenta.
    const timers = [120, 400, 900, 1600, 2600].map((ms) => window.setTimeout(check, ms));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(trailing);
      timers.forEach(clearTimeout);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.classList.toggle('menu-open', open);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`nav ${hidden && !open ? 'is-hidden' : ''} ${light || open ? 'is-light' : ''}`}>
        <a href="/" className="nav-logo" aria-label={`${company.name}, início`}>
          <Logo />
        </a>
        <nav className="nav-pill glass nav-links" aria-label="Seções do site">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav-pill nav-cta" href="#contato">
          <span className="roll">
            <span className="roll-a">Fale conosco</span>
            <span className="roll-b" aria-hidden="true">
              Fale conosco
            </span>
          </span>
        </a>
        <button
          type="button"
          className="nav-pill glass nav-toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </header>

      <div id="menu" className={`menu ${open ? 'is-open' : ''}`} aria-hidden={!open} data-lenis-prevent>
        <nav aria-label="Menu">
          {[...nav, { href: '#contato', label: 'Contato' }].map((item, i) => (
            <a key={item.href} href={item.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
              <span className="menu-num">{String(i + 1).padStart(3, '0')}</span>
              <SplitText text={item.label} delay={i * 2} />
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={`mailto:${company.email}`} tabIndex={open ? 0 : -1}>
            {company.email}
          </a>
          <span>{company.city}</span>
        </div>
      </div>
    </>
  );
}
