import { useState, type CSSProperties } from 'react';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { asset } from '../../data/content';

/** Fim da régua, em reais. A faixa e o controle usam a mesma escala: o botão anda na ponta do preço. */
const MAX = 180;
const MIN = 80;
const VENDAS = 300;
// Valores de exemplo, os mesmos da calculadora da home. Não são a tabela de nenhum marketplace.
const CUSTO = 52;
const FRETE = 21;
const COMISSAO = 0.16;
const IMPOSTO = 0.06;
const ADS = 0.08;

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const at = (v: number) => `${(v / MAX) * 100}%`;

/** Para onde vai cada real: arraste o preço e veja o que sobra (ou falta) em cada venda. */
export function PriceStrip() {
  const [reais, setReais] = useState(99);
  const [frete, setFrete] = useState(true);
  const [ads, setAds] = useState(true);
  const preco = reais + 0.9;

  const partes = [
    { nome: 'Produto', valor: CUSTO },
    { nome: 'Frete', valor: frete ? FRETE : 0 },
    { nome: 'Comissão', valor: preco * COMISSAO },
    { nome: 'Imposto', valor: preco * IMPOSTO },
    { nome: 'Anúncio', valor: ads ? preco * ADS : 0 },
  ];
  const custos = partes.reduce((t, p) => t + p.valor, 0);
  const sobra = Math.round((preco - custos) * 100) / 100;
  const perde = sobra < 0;
  const animada = useAnimatedNumber(sobra, 260);

  let inicio = 0;
  return (
    <div data-tone="light" className={`strip ${perde ? 'is-loss' : ''}`}>
      <div className="strip-top">
        <div className="strip-product">
          <img src={asset('/img/pessoas/mochila.webp')} alt="" width={900} height={900} />
          <p>
            <b>Mochila para notebook</b>
            <span>Produto de exemplo</span>
          </p>
        </div>
        <p className="strip-verdict" aria-live="polite">
          <span>{perde ? 'Você perde em cada venda' : 'Sobra para você em cada venda'}</span>
          <strong>{brl.format(Math.abs(animada))}</strong>
          <span>
            Em {VENDAS} vendas por mês: {perde ? 'menos ' : ''}
            <b>{brl.format(Math.abs(sobra * VENDAS))}</b>
          </span>
        </p>
      </div>

      <div className="strip-ruler">
        <div className="strip-bar" aria-hidden="true">
          {partes.map((p, i) => {
            const left = inicio;
            inicio += p.valor;
            return <i key={p.nome} className={`strip-part strip-part--${i + 1}`} style={{ left: at(left), width: at(p.valor) }} />;
          })}
          <i
            className="strip-part strip-rest"
            style={{ left: at(Math.min(preco, custos)), width: at(Math.abs(sobra)) }}
          />
        </div>
        <input
          type="range"
          className="strip-range"
          min={0}
          max={MAX}
          step={1}
          value={reais}
          style={{ '--at': at(preco) } as CSSProperties}
          aria-label="Preço de venda"
          aria-valuetext={brl.format(preco)}
          onChange={(e) => setReais(Math.min(MAX - 1, Math.max(MIN, Number(e.target.value))))}
        />
        <output className="strip-price" style={{ left: `clamp(48px, ${at(preco)}, 100% - 48px)` }}>
          <small>Arraste o preço</small>
          {brl.format(preco)}
        </output>
      </div>

      <ul className="strip-legend">
        {partes.map((p, i) => (
          <li key={p.nome} className={p.valor ? undefined : 'is-off'}>
            <i className={`strip-part--${i + 1}`} />
            {p.nome}
            <b>{brl.format(p.valor)}</b>
          </li>
        ))}
        <li>
          <i className="strip-rest" />
          {perde ? 'Falta' : 'Sobra'}
          <b>{brl.format(Math.abs(sobra))}</b>
        </li>
      </ul>

      <div className="strip-switches">
        <label>
          <input type="checkbox" role="switch" checked={frete} onChange={(e) => setFrete(e.target.checked)} />
          Você paga o frete
        </label>
        <label>
          <input type="checkbox" role="switch" checked={ads} onChange={(e) => setAds(e.target.checked)} />
          Anúncio pago ligado
        </label>
      </div>
    </div>
  );
}
