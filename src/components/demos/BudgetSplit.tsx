import { useState } from 'react';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { Slider } from './Slider';

const VERBA = 3000;
// Exemplo: a campanha A traz clique barato que quase não compra; a B traz menos clique, de quem compra.
const A = { clique: 0.5, volta: 0.4 };
const B = { clique: 2, volta: 4 };
const brl = (n: number) => `R$\u00a0${Math.round(n).toLocaleString('pt-BR')}`;

/** Divida a verba entre duas campanhas: a que tem mais cliques não é a que vende mais. */
export function BudgetSplit() {
  const [b, setB] = useState(400);
  const a = VERBA - b;
  const cliques = a / A.clique + b / B.clique;
  const vendas = a * A.volta + b * B.volta;
  const v = useAnimatedNumber(vendas, 260);
  const c = useAnimatedNumber(cliques, 260);
  const perde = vendas < VERBA;
  const alt = (n: number, max: number) => ({ transform: `scaleY(${Math.max(0.02, n / max)})` });
  return (
    <div data-tone="light" className="demo budget">
      <div className="budget-out">
        <div>
          <p>Cliques</p>
          <strong>{Math.round(c).toLocaleString('pt-BR')}</strong>
          <i aria-hidden="true">
            <i style={alt(c, 6000)} />
          </i>
        </div>
        <div className={perde ? 'is-loss' : 'is-gain'}>
          <p>Voltou em vendas</p>
          <strong>{brl(v)}</strong>
          <i aria-hidden="true">
            <i style={alt(v, 13000)} />
            <span style={{ bottom: `${(VERBA / 13000) * 100}%` }}>verba</span>
          </i>
        </div>
      </div>
      <div className="budget-in">
        <p>
          <span>
            Campanha de cliques <b>{brl(a)}</b>
          </span>
          <span>
            Campanha de vendas <b>{brl(b)}</b>
          </span>
        </p>
        <Slider label="Verba na campanha de vendas" text={`${brl(b)} em vendas e ${brl(a)} em cliques`} min={0} max={VERBA} step={100} value={b} onChange={setB} />
        <p className="budget-say" aria-live="polite">
          {perde ? `Muito clique, e a verba de ${brl(VERBA)} não voltou.` : 'Menos cliques, mais dinheiro no caixa.'}
        </p>
      </div>
    </div>
  );
}
