import { useRef, useState } from 'react';
import { Flip, useGSAP } from '../../lib/gsap';
import { Button } from '../ui';

const ETAPAS = ['Orçamento', 'Negociação', 'Fechado'];
const brl = (n: number) => `R$\u00a0${n.toLocaleString('pt-BR')}`;

type Negocio = { id: string; nome: string; valor: number; etapa: number; planilha: [nome: string, valor: string, obs: string] };
const INICIO: Negocio[] = [
  { id: 'sol', nome: 'Padaria Sol', valor: 3200, etapa: 0, planilha: ['padaria sol', '3.2OO', 'ligar??'] },
  { id: 'horizonte', nome: 'Mercado Horizonte', valor: 7800, etapa: 1, planilha: ['Merc. Horizonte', 'R$7800', 'ver c/ Ana'] },
  { id: 'ribeiro', nome: 'Oficina Ribeiro', valor: 1450, etapa: 0, planilha: ['OFICINA RIBEIRO', '1450,00', 'mandou msg dia 12'] },
  { id: 'verde', nome: 'Viveiro Verde', valor: 5600, etapa: 2, planilha: ['viveiro verde ', '#VALOR!', 'fechou?'] },
  { id: 'lima', nome: 'Hotel Lima', valor: 12400, etapa: 1, planilha: ['Hotel lima', '12.400', '(sem telefone)'] },
];

/** A planilha vira um quadro de vendas; no quadro, cada toque leva o negócio para a etapa seguinte. */
export function SheetToSystem() {
  const root = useRef<HTMLDivElement>(null);
  const flip = useRef<Flip.FlipState>();
  const [sistema, setSistema] = useState(false);
  const [negocios, setNegocios] = useState(INICIO);

  const guardar = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    flip.current = Flip.getState(root.current!.querySelectorAll('[data-flip-id]'));
  };

  useGSAP(
    () => {
      if (!flip.current) return;
      Flip.from(flip.current, {
        targets: '[data-flip-id]',
        duration: 0.75,
        ease: 'power3.inOut',
        stagger: 0.04,
        absolute: true,
      });
      flip.current = undefined;
    },
    { scope: root, dependencies: [sistema, negocios] },
  );

  const trocar = () => {
    guardar();
    setSistema(!sistema);
    setNegocios(INICIO);
  };
  const avancar = (id: string) => {
    guardar();
    setNegocios((l) => l.map((n) => (n.id === id ? { ...n, etapa: (n.etapa + 1) % 3 } : n)));
  };

  return (
    <div ref={root} data-tone="light" className="demo sheet2">
      <div className="demo-foot demo-foot--top">
        <p aria-live="polite">
          {sistema ? 'Toque em um negócio para ele andar de etapa.' : 'Nome repetido, valor quebrado, recado perdido.'}
        </p>
        <Button variant={sistema ? 'outline' : 'solid'} onClick={trocar}>
          {sistema ? 'Voltar para a planilha' : 'Transformar em sistema'}
        </Button>
      </div>

      {sistema ? (
        <div className="board">
          {ETAPAS.map((e, i) => {
            const dela = negocios.filter((n) => n.etapa === i);
            return (
              <section key={e} aria-label={e}>
                <h3>
                  {e}
                  <span>{brl(dela.reduce((t, n) => t + n.valor, 0))}</span>
                </h3>
                {dela.map((n) => (
                  <button key={n.id} type="button" data-flip-id={n.id} className="board-card" onClick={() => avancar(n.id)}>
                    <b>{n.nome}</b>
                    {brl(n.valor)}
                  </button>
                ))}
              </section>
            );
          })}
        </div>
      ) : (
        <div className="xls">
          <p className="xls-row xls-head">
            <span>cliente</span>
            <span>valor</span>
            <span>obs</span>
          </p>
          {INICIO.map((n) => (
            <p key={n.id} data-flip-id={n.id} className={`xls-row xls-row--${n.id}`}>
              {n.planilha.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </p>
          ))}
          <p className="xls-row is-dup">
            <span>PADARIA SOL (2)</span>
            <span>3200</span>
            <span>repetido</span>
          </p>
        </div>
      )}
    </div>
  );
}
