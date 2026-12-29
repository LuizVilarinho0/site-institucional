import type { ReactNode } from 'react';
import type { Photo } from './SalesPage';

/** Ficha do trabalho, no pé do topo: quando, onde, com o quê e o resultado. */
export function CaseFacts({ items }: { items: [label: string, value: string][] }) {
  return (
    <dl className="cfacts">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Como estava antes: título e foto de um lado, texto do outro. */
export function CaseSituation({ title, photo, children }: { title: string; photo: Photo; children: ReactNode }) {
  return (
    <section className="csec" aria-labelledby="situacao-title">
      <div className="container csec-grid">
        <h2 id="situacao-title" className="story-title reveal">
          {title}
        </h2>
        <div className="csec-text ctext reveal">{children}</div>
        <figure className="csec-photo reveal">
          <img src={photo.src} alt={photo.alt} width={1500} height={1000} loading="lazy" decoding="async" />
          <figcaption>Foto ilustrativa.</figcaption>
        </figure>
      </div>
    </section>
  );
}

export type CaseStep = { title: string; body: ReactNode; detail?: ReactNode };

/** O que foi feito, na ordem em que foi feito. */
export function CaseSteps({ title, steps }: { title: string; steps: CaseStep[] }) {
  return (
    <section className="csec" aria-labelledby="feito-title">
      <div className="container">
        <h2 id="feito-title" className="story-title reveal">
          {title}
        </h2>
        <ol className="csteps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <h3 className="reveal">
                <span aria-hidden="true">{i + 1}</span>
                {s.title}
              </h3>
              <div className="reveal">
                <div className="ctext">{s.body}</div>
                {s.detail}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Termo e explicação, um embaixo do outro. */
export function CaseList({ items }: { items: [term: string, text: string][] }) {
  return (
    <dl className="clist">
      {items.map(([term, text]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Tabela com legenda. No celular, cada linha vira um bloco com o nome da coluna ao lado do valor. */
export function CaseTable({ caption, head, rows, note }: { caption: string; head: string[]; rows: ReactNode[][]; note?: string }) {
  return (
    <figure className="ctable">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row">
                    {cell}
                  </th>
                ) : (
                  <td key={j} data-label={head[j]}>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {note && <figcaption>{note}</figcaption>}
    </figure>
  );
}

/** Conta escrita por extenso. Com `bottom`, o lado direito vira uma fração. */
export function CaseFormula({ label, top, bottom }: { label: string; top: string; bottom?: string }) {
  return (
    <p className="cformula">
      <strong>{label}</strong>
      <span aria-hidden="true">=</span>
      <span className="sr-only"> é igual a </span>
      {bottom ? (
        <span className="cformula-frac">
          <span>{top}</span>
          <span className="sr-only"> dividido por </span>
          <span>{bottom}</span>
        </span>
      ) : (
        <span>{top}</span>
      )}
    </p>
  );
}

/** Resultado em destaque. */
export function CaseResult({ value, title, children }: { value?: string; title: string; children: ReactNode }) {
  return (
    <section className="csec" aria-labelledby="resultado-title">
      <div className="container">
        <div className={`cresult ${value ? '' : 'cresult--text'} reveal`}>
          <h2 id="resultado-title">
            {value && <strong>{value}</strong>}
            {title}
          </h2>
          <div className="ctext">{children}</div>
        </div>
      </div>
    </section>
  );
}

/** Os quatro números de um anúncio, com um exemplo. Usado no trabalho da agência e no serviço de tráfego pago. */
export function AdsMetrics() {
  return (
    <CaseTable
      caption="Exemplo: R$ 1.000 investidos, 50.000 exibições, 1.000 cliques e 20 vendas que somaram R$ 4.000"
      head={['Número', 'A conta', 'O que ele responde', 'No exemplo']}
      rows={[
        ['CTR', 'cliques ÷ exibições', 'O anúncio chama a atenção de quem vê?', '2%'],
        ['CPC', 'gasto ÷ cliques', 'Quanto custa trazer uma pessoa até a página?', 'R$ 1'],
        ['CPA', 'gasto ÷ vendas ou contatos', 'Quanto custa cada venda?', 'R$ 50'],
        ['ROAS', 'vendas ÷ gasto', 'Quanto voltou para cada real investido?', '4 vezes'],
      ]}
      note="Números redondos, só para mostrar a conta. Não são resultado de cliente."
    />
  );
}

/** O que mudar em cada situação. */
export function AdsReading() {
  return (
    <CaseTable
      caption="Como os números apontam o ajuste"
      head={['O que aparece', 'O que costuma ser', 'O que mudar']}
      rows={[
        ['CTR baixo', 'O anúncio não para o dedo de quem rola a tela, ou fala com o público errado', 'Imagem, vídeo e primeira frase. Depois, o público'],
        ['CTR bom e CPA alto', 'A pessoa clica, mas não compra', 'A página de destino, o preço, o frete e a promessa do anúncio'],
        ['CPC subindo', 'O mesmo público já viu o anúncio muitas vezes', 'Anúncio novo ou público maior'],
        ['ROAS bom, com a verba no limite', 'Há espaço para vender mais', 'Aumento de verba aos poucos, sem mexer no resto'],
      ]}
    />
  );
}

/** Assunto de uma página de serviço: o título de um lado, a explicação do outro. */
export function Topic({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="topic" aria-labelledby={id}>
      <div className="container topic-grid">
        <h2 id={id} className="reveal">
          {title}
        </h2>
        <div className="topic-body ctext reveal">{children}</div>
      </div>
    </section>
  );
}

/** O caminho de alguma coisa em paradas, ligadas por uma linha. */
export function CaseFlow({ items }: { items: [title: string, text: string][] }) {
  return (
    <ol className="cflow">
      {items.map(([title, text]) => (
        <li key={title}>
          <b>{title}</b>
          {text}
        </li>
      ))}
    </ol>
  );
}
