import { type CSSProperties, type ReactNode, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { KairosDrop } from './Brand';

/**
 * "Vídeo" de produto feito em código, em dois capítulos: o que se perde sem a ferramenta (noite) e o
 * que se ganha com ela (dourado). Toca sozinho quando aparece, com pausa e botões dos capítulos.
 *
 * A gota da Kairos conduz a cena: ela cai como o ponto final de cada frase e, onde bate, abre a imagem.
 *
 * Enquadramento: frase e imagem ficam dentro do mesmo bloco. Cada frase tem UMA coisa na tela (um `.shot`), sempre no mesmo lugar, e dentro dela só
 * o detalhe que importa fica marcado.
 *
 * Sem JavaScript a cena fica parada no último quadro (`data-last`); com movimento reduzido ela não toca
 * sozinha e os capítulos mostram o quadro final de cada parte.
 */

export type StoryKit = {
  t: gsap.core.Timeline;
  q: gsap.utils.SelectorFunc;
  /** Frase `i` em cena de `from` até `to` (sem `to`, fica até o fim). */
  cap: (i: number, from: number, to?: number) => void;
  /** Corte: a imagem se abre a partir da gota, meio segundo depois da frase. */
  shot: (sel: string, from: number, to?: number) => void;
  pop: (sel: string, at: number) => void;
  /** Marca-texto: corre por trás da palavra. */
  mark: (sel: string, at: number) => void;
  count: (sel: string, from: number, to: number, at: number, duration: number, ease?: string) => void;
};

type StoryProps = {
  title: string;
  /** A cena contada em texto, para leitores de tela. */
  summary: string;
  caps: { text: string; sub?: string }[];
  chapters: [string, string];
  /** Duração de cada capítulo, em segundos. */
  dur: { a: number; b: number };
  /** Monta a linha do tempo. Precisa ser uma função fixa, fora do componente. */
  play: (kit: StoryKit) => void;
  children: ReactNode;
};

export function Story({ title, summary, caps: captions, chapters, dur, play, children }: StoryProps) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline>();
  /** Pausado pela pessoa: não volta a tocar sozinho ao rolar. */
  const held = useRef(false);
  const [act, setAct] = useState(1);
  const [state, setState] = useState<'paused' | 'playing' | 'ended'>('paused');

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const t = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out', duration: 0.6 },
        onUpdate: () => {
          const now = t.time();
          root.current?.style.setProperty('--p1', String(Math.min(1, now / dur.a)));
          root.current?.style.setProperty('--p2', String(Math.max(0, (now - dur.a) / dur.b)));
          setAct(now < dur.a ? 0 : 1);
        },
        onComplete: () => setState('ended'),
      });
      tl.current = t;

      const caps = q('.story-cap');
      const narrow = window.matchMedia('(max-width: 760px)').matches;
      const cap = (i: number, from: number, to?: number) => {
        const part = (sel: string) => caps[i].querySelectorAll(sel);
        t.set(caps[i], { autoAlpha: 1, y: 0 }, from)
          .fromTo(part('.cap-w > span'), { yPercent: 115 }, { yPercent: 0, duration: 0.7, ease: 'expo.out', stagger: 0.045 }, from)
          // A gota cai esticada, achata ao bater e volta à forma.
          .fromTo(part('.cap-drop svg'), { y: -520, scaleY: 1.7, scaleX: 0.7 }, { y: 0, duration: 0.36, ease: 'power2.in' }, from + 0.18)
          .to(part('.cap-drop svg'), { scaleY: 0.5, scaleX: 1.5, duration: 0.09, ease: 'power2.out' }, from + 0.54)
          .to(part('.cap-drop svg'), { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1, 0.45)' }, from + 0.63)
          .fromTo(part('.cap-drop i'), { scale: 0.3, opacity: 0.9 }, { scale: 5, opacity: 0, duration: 0.8, ease: 'power2.out' }, from + 0.54)
          .fromTo(part('.story-sub'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 }, from + 0.8);
        if (to) t.to(caps[i], { y: -18, autoAlpha: 0, duration: 0.25, ease: 'power2.in' }, to - 0.25);
      };
      const origin = narrow ? '20% 0%' : '0% 50%';
      const shot = (sel: string, from: number, to?: number) => {
        t.set(q(sel), { autoAlpha: 1, scale: 1 }, from + 0.5).fromTo(
          q(sel),
          { clipPath: `circle(0% at ${origin})`, x: narrow ? 0 : 50 },
          { clipPath: `circle(150% at ${origin})`, x: 0, duration: 0.85, ease: 'power2.inOut', immediateRender: false },
          from + 0.5,
        );
        if (to) t.to(q(sel), { autoAlpha: 0, scale: 0.97, duration: 0.25, ease: 'power2.in' }, to - 0.25);
      };
      const pop = (sel: string, at: number) =>
        t.fromTo(q(sel), { scale: 0.7, autoAlpha: 0, y: 14 }, { scale: 1, autoAlpha: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)' }, at);
      /** Marca-texto: corre por trás da palavra. */
      const mark = (sel: string, at: number) =>
        t.fromTo(q(sel), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: 'power2.inOut' }, at);
      const count = (sel: string, from: number, to: number, at: number, duration: number, ease = 'none') =>
        t.fromTo(
          q(sel),
          { textContent: from },
          {
            textContent: to,
            duration,
            ease,
            immediateRender: false,
            modifiers: { textContent: (v: string) => Math.round(parseFloat(v)).toLocaleString('pt-BR') },
          },
          at,
        );

      // Estado de partida: noite, quadro vazio. No segundo capítulo, amanhece.
      t.set(q('.story-day, .story-paper'), { clipPath: 'circle(0% at 74% 108%)' }, 0)
        .set([caps, q('.shot')], { autoAlpha: 0 }, 0)
        .fromTo(
          q('.story-day, .story-paper'),
          { clipPath: 'circle(0% at 74% 108%)' },
          { clipPath: 'circle(150% at 74% 108%)', duration: 1.1, ease: 'power2.inOut', immediateRender: false },
          dur.a - 0.3,
        );
      play({ t, q, cap, shot, pop, mark, count });
      t.set({}, {}, dur.a + dur.b);

      t.time(0.01);
      if (reduce) {
        t.time(dur.a - 0.5);
        return;
      }
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top 62%',
        end: 'bottom 20%',
        onToggle: (self) => {
          if (self.isActive && !held.current && t.progress() < 1) {
            t.play();
            setState('playing');
          } else if (!self.isActive && t.isActive()) {
            t.pause();
            setState('paused');
          }
        },
      });
    },
    { scope: root },
  );

  const toggle = () => {
    const t = tl.current;
    if (!t) return;
    if (state === 'playing') {
      held.current = true;
      t.pause();
      setState('paused');
    } else {
      held.current = false;
      if (state === 'ended') t.time(0);
      t.play();
      setState('playing');
    }
  };

  const goTo = (i: number) => {
    const t = tl.current;
    if (!t) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      t.pause().time(i ? dur.a + dur.b : dur.a - 0.5);
      return;
    }
    held.current = false;
    t.play(i ? dur.a : 0);
    setState('playing');
  };

  return (
    <section className="story" aria-labelledby="story-title">
      <div className="container">
        <h2 id="story-title" className="story-title reveal">
          {title}
        </h2>
        <div ref={root} className="story-stage" data-act={act} style={{ '--p1': 0, '--p2': 0 } as CSSProperties}>
          <p className="sr-only">{summary}</p>
          <div className="story-scene" aria-hidden="true">
            <i className="story-day" />
            <div className="story-block">
              <i className="story-paper" />
              <div className="story-caps">
                {captions.map((c, i) => (
                  <div key={c.text} className="story-cap" data-last={i === captions.length - 1 || undefined}>
                    <Phrase text={c.text} />
                    {c.sub && <p className="story-sub">{c.sub}</p>}
                  </div>
                ))}
              </div>
              <div className="story-frame">{children}</div>
            </div>
          </div>

          <div className="story-bar">
            <button
              type="button"
              className="story-play"
              onClick={toggle}
              aria-label={state === 'playing' ? 'Pausar a cena' : state === 'ended' ? 'Ver a cena de novo' : 'Tocar a cena'}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                {state === 'playing' ? (
                  <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                ) : state === 'ended' ? (
                  <path d="M12 5V1.5L6.5 6.3 12 11V7.2a5.3 5.3 0 1 1-5.3 5.3H4.5A7.5 7.5 0 1 0 12 5Z" />
                ) : (
                  <path d="M8 5v14l11-7z" />
                )}
              </svg>
            </button>
            {chapters.map((c, i) => (
              <button key={c} type="button" className="story-chapter" aria-pressed={act === i} onClick={() => goTo(i)}>
                {c}
                <i aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Frase com máscara por palavra e a gota da Kairos no lugar do ponto final. */
function Phrase({ text }: { text: string }) {
  const words = text.replace(/\.$/, '').split(' ');
  const word = (w: string) => (
    <span className="cap-w">
      <span>{w}</span>
    </span>
  );
  return (
    <p>
      {words.slice(0, -1).map((w, i) => (
        <span key={i}>{word(w)} </span>
      ))}
      <span className="cap-end">
        {word(words[words.length - 1])}
        <span className="cap-drop">
          <i />
          <KairosDrop height={40} />
        </span>
      </span>
    </p>
  );
}

/** Tela de conversa: cabeçalho com o contato e as mensagens. */
export function Chat({
  name,
  initials,
  marked,
  children,
}: {
  name: string;
  initials: string;
  marked?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="chat">
      <p className="chat-head">
        <svg viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2 2 10l8 8" />
        </svg>
        <span>{initials}</span>
        <b className={marked ? 'mark mark--erro' : undefined}>
          {marked && <i />}
          {name}
        </b>
      </p>
      <div className="chat-body">{children}</div>
    </div>
  );
}
