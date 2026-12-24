import { useEffect, useRef, useState } from 'react';
import { Button } from '../ui';
import { MiniSite } from './MiniSite';

const LENTO = 6;
const RAPIDO = 0.9;
const seg = (n: number) => `${n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s`;

/** Dois sites iguais abrindo ao mesmo tempo: um pesado, outro leve. */
export function SiteRace() {
  const [t, setT] = useState(LENTO);
  const raf = useRef(0);
  const root = useRef<HTMLDivElement>(null);

  const abrir = () => {
    cancelAnimationFrame(raf.current);
    const inicio = performance.now();
    const passo = (agora: number) => {
      const s = Math.min(LENTO, Math.max(0, (agora - inicio) / 1000));
      setT(s);
      if (s < LENTO) raf.current = requestAnimationFrame(passo);
    };
    setT(0);
    raf.current = requestAnimationFrame(passo);
  };

  useEffect(() => {
    // Larga sozinha uma vez, quando a corrida aparece na tela.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        abrir();
      },
      { threshold: 0.45 },
    );
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) io.observe(root.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const fim = t >= LENTO;
  return (
    <div ref={root} data-tone="light" className="demo race">
      <div className="race-grid">
        {(
          [
            ['Site pesado', LENTO],
            ['Site feito pela Kairos', RAPIDO],
          ] as const
        ).map(([nome, dur]) => {
          const p = Math.min(1, t / dur);
          return (
            <figure key={nome} className={dur === RAPIDO ? 'is-fast' : undefined}>
              <figcaption>
                {nome}
                <strong>{seg(Math.min(t, dur))}</strong>
              </figcaption>
              <div className="win">
                <i className="win-load" style={{ transform: `scaleX(${p})`, opacity: p < 1 ? 1 : 0 }} />
                <MiniSite ramo="clinica" loaded={p} />
              </div>
            </figure>
          );
        })}
      </div>
      <div className="demo-foot">
        <p aria-live="polite">
          {fim ? 'Os dois abriram. Qual deles o seu cliente esperaria?' : t > 3 ? 'O cliente já está lendo um e ainda espera o outro.' : 'Abrindo os dois ao mesmo tempo.'}
        </p>
        <Button variant="dark" onClick={abrir}>
          Abrir de novo
        </Button>
      </div>
    </div>
  );
}
