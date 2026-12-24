import { useState } from 'react';
import { CheckIcon } from '../Icons';
import { MiniSite, RAMOS, type Ramo } from './MiniSite';
import { Tabs } from './Tabs';

const OPCOES = (Object.keys(RAMOS) as Ramo[]).map((id) => ({ id, label: RAMOS[id].aba }));

/** Troque o ramo e veja o site mudar de cara e de função. */
export function BizSwitch() {
  const [ramo, setRamo] = useState<Ramo>('industria');
  return (
    <section className="listing" aria-labelledby="biz-title">
      <div className="container listing-grid">
        <div className="listing-copy">
          <h2 id="biz-title" className="story-title reveal">
            Cada negócio, um site só dele.
          </h2>
          <p className="listing-text">Escolha um ramo e veja como a página muda.</p>
          <Tabs label="Ramo" options={OPCOES} value={ramo} onChange={setRamo} />
          <ul key={ramo} className="biz-points" aria-live="polite">
            {RAMOS[ramo].pontos.map((p) => (
              <li key={p}>
                <CheckIcon size={15} />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="win win--big" key={ramo}>
          <MiniSite ramo={ramo} />
        </div>
      </div>
    </section>
  );
}
