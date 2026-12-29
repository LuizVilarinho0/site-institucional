import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { company, nav, services } from '../data/content';
import { serviceUrl } from '../lib/urls';
import { Logo } from './Brand';
import { lenis } from '../hooks/useSmoothScroll';
import { ChevronIcon } from './Icons';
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

const SERVICES = '/servicos/';

/** Página atual do menu: as de serviço e de projeto acendem o item da lista a que pertencem. */
const isCurrent = (href: string, pathname: string) => {
  const path = `${pathname.replace(/\/+$/, '')}/`.replace('/trabalhos/', '/projetos/');
  return href === '/' ? path === '/' : path.startsWith(href);
};

/** "Serviços" no computador: abre a lista ao passar o mouse, pela seta ou pelo teclado. */
function ServicesDrop({ label, current }: { label: string; current: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`nav-drop ${open ? 'is-open' : ''}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <a href={SERVICES} aria-current={current ? 'page' : undefined} onClick={() => setOpen(false)}>
        {label}
      </a>
      <button type="button" aria-expanded={open} aria-controls="nav-servicos" aria-label="Mostrar os serviços" onClick={() => setOpen((v) => !v)}>
        <ChevronIcon size={14} />
      </button>
      <div id="nav-servicos" className="nav-drop-panel">
        <ul>
          {services.map((s) => (
            <li key={s.slug}>
              <a href={serviceUrl(s.slug)} onClick={() => setOpen(false)}>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [light, setLight] = useState(false);
  const { pathname } = useLocation();

  // Esconde o menu ao rolar para baixo e mostra ao rolar para cima.
  // A rolagem suave anda de pouco em pouco: soma o caminho desde a última virada, em vez de olhar um passo só.
  // O fundo troca de tom conforme o fundo que passa por trás (claro ou escuro).
  useEffect(() => {
    let last = window.scrollY;
    let turn = last; // onde a rolagem mudou de sentido pela última vez
    let down = true;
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
      // Sem os limites, o "elástico" do iPhone no fim da página contaria como subida.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = Math.max(0, Math.min(window.scrollY, max));
      if (y !== last && y > last !== down) {
        down = y > last;
        turn = last;
      }
      last = y;
      setSolid(y > 24);
      if (y < 80) setHidden(false);
      else if (down && y - turn > 10) setHidden(true);
      else if (!down && turn - y > 10) setHidden(false);
      // O tom do fundo muda devagar: conferir a cada 120 ms basta e poupa o celular.
      if (!frame && performance.now() - lastCheck > 120) frame = requestAnimationFrame(check);
      // E uma última conferida quando a rolagem para.
      window.clearTimeout(trailing);
      trailing = window.setTimeout(check, 160);
    };
    setHidden(false);
    setSolid(last > 24);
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
      <header className={`nav ${hidden && !open ? 'is-hidden' : ''} ${solid && !open ? 'is-solid' : ''} ${light || open ? 'is-light' : ''}`}>
        <a href="/" className="nav-logo" aria-label={`${company.name}, início`}>
          <Logo />
        </a>
        <nav className="nav-pill glass nav-links" aria-label="Seções do site">
          {nav.map((item) =>
            item.href === SERVICES ? (
              <ServicesDrop key={item.href} label={item.label} current={isCurrent(item.href, pathname)} />
            ) : (
              <a key={item.href} href={item.href} aria-current={isCurrent(item.href, pathname) ? 'page' : undefined}>
                {item.label}
              </a>
            ),
          )}
        </nav>
        <a className="nav-pill nav-cta" href="/contato/">
          <span className="roll" data-text="Fale conosco">
            <span className="roll-a">Fale conosco</span>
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
          {nav.map((item, i) => (
            <div key={item.href} className="menu-item">
              <a
                href={item.href}
                tabIndex={open ? 0 : -1}
                aria-current={isCurrent(item.href, pathname) ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                <SplitText text={item.label} delay={i * 2} />
              </a>
              {item.href === SERVICES && (
                <>
                  <button
                    type="button"
                    className="menu-more"
                    tabIndex={open ? 0 : -1}
                    aria-expanded={sub}
                    aria-controls="menu-servicos"
                    aria-label={sub ? 'Esconder os serviços' : 'Mostrar os serviços'}
                    onClick={() => setSub((v) => !v)}
                  >
                    <ChevronIcon size={22} />
                  </button>
                  <ul id="menu-servicos" className="menu-sub" hidden={!sub}>
                    {services.map((s) => (
                      <li key={s.slug}>
                        <a href={serviceUrl(s.slug)} onClick={() => setOpen(false)}>
                          {s.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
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
