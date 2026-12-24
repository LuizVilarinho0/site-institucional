import { useState } from 'react';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';

const CANAIS = [
  { nome: 'Shopee', feito: 'Catálogo refeito' },
  { nome: 'Amazon', feito: 'Preço próprio do canal' },
  { nome: 'Magalu', feito: 'Pedidos no mesmo sistema' },
  { nome: 'B2W', feito: 'Estoque e nota ligados' },
];

/** Ligue os quatro canais parados e veja o resultado do primeiro ano. */
export function ChannelSwitch() {
  const [on, setOn] = useState([false, false, false, false]);
  const ligados = on.filter(Boolean).length;
  const todos = ligados === 4;
  const valor = useAnimatedNumber(todos ? 2 : 0, 900);
  return (
    <div data-tone="light" className="demo chans">
      <div className="chans-grid">
        {CANAIS.map((c, i) => (
          <label key={c.nome} className={`shop ${on[i] ? 'is-open' : ''}`}>
            <span className="shop-awning" aria-hidden="true" />
            <b>{c.nome}</b>
            <span className="shop-door" aria-hidden="true">
              <i />
            </span>
            <span className="shop-state">{on[i] ? c.feito : 'Parado'}</span>
            <input type="checkbox" role="switch" checked={on[i]} onChange={() => setOn((l) => l.map((x, n) => (n === i ? !x : x)))} />
          </label>
        ))}
      </div>
      <p className={`chans-total ${todos ? 'is-on' : ''}`} aria-live="polite">
        {todos ? (
          <>
            Mais de <strong>R$ {valor.toLocaleString('pt-BR', { maximumFractionDigits: valor > 1.99 ? 0 : 1 })} milhões</strong> no primeiro ano
          </>
        ) : ligados ? (
          `${ligados} de 4 canais vendendo`
        ) : (
          'Ligue os quatro canais'
        )}
      </p>
    </div>
  );
}
