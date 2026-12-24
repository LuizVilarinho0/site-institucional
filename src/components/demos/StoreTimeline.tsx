import { useState } from 'react';
import { Slider } from './Slider';

const MARCOS = [
  { d: 1, t: 'Loja aberta', x: 'A conta nasce com o cadastro completo.' },
  { d: 10, t: 'Primeiros anúncios', x: 'Cada produto entra com preço calculado.' },
  { d: 25, t: 'Primeiras vendas', x: 'As campanhas trazem os pedidos do começo.' },
  { d: 45, t: 'Compras planejadas', x: 'O fornecedor entrega antes de faltar.' },
  { d: 65, t: 'Reputação em dia', x: 'Prazo cumprido e cliente respondido.' },
  { d: 88, t: 'Full liberado', x: 'O estoque vai para o galpão do Mercado Livre.' },
];
const CAIXAS = 24;

/** Arraste os 90 dias: a prateleira enche, a reputação sobe e o Full é liberado. */
export function StoreTimeline() {
  const [dia, setDia] = useState(1);
  const atual = [...MARCOS].reverse().find((m) => m.d <= dia)!;
  const full = dia >= 88;
  const cheias = Math.round((dia / 88) * CAIXAS);
  const nivel = Math.min(5, Math.ceil(dia / 16));
  return (
    <div data-tone="light" className={`demo days ${full ? 'is-full' : ''}`}>
      <div className="days-grid">
        <div className="days-copy">
          <p className="days-num">
            Dia <strong>{dia}</strong>
          </p>
          <div key={atual.t} className="days-now" aria-live="polite">
            <h2>{atual.t}</h2>
            <p>{atual.x}</p>
          </div>
          <p className="days-rep">
            Reputação da loja
            <span aria-hidden="true">
              {[1, 2, 3, 4, 5].map((n) => (
                <i key={n} className={n === nivel ? `is-on r${n}` : `r${n}`} />
              ))}
            </span>
          </p>
        </div>
        <div className="shelf" aria-hidden="true">
          {Array.from({ length: CAIXAS }, (_, i) => (
            <span key={i}>
              <i className={i < cheias ? 'is-on' : undefined} />
            </span>
          ))}
        </div>
      </div>
      <Slider label="Dia da loja" text={`Dia ${dia}: ${atual.t}`} min={1} max={90} value={dia} onChange={setDia} />
      <p className="days-hint">
        <span>Abertura</span>
        <span>Arraste os dias</span>
        <span>Full</span>
      </p>
    </div>
  );
}
