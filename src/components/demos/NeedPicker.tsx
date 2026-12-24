import { useState } from 'react';
import { WhatsAppIcon } from '../Icons';
import { Tabs } from './Tabs';

const CAMINHOS = {
  aquecer: { label: 'Aquecer', linha: 'Resistências elétricas', texto: 'Tipos de resistência para cada aplicação.', msg: 'Olá! Preciso de uma resistência para a minha máquina.' },
  medir: { label: 'Medir', linha: 'Sensores de temperatura', texto: 'Sensores para acompanhar o processo.', msg: 'Olá! Preciso de um sensor de temperatura.' },
  controlar: { label: 'Controlar', linha: 'Controladores', texto: 'Aparelhos que mantêm a temperatura certa.', msg: 'Olá! Preciso de um controlador de temperatura.' },
  automatizar: { label: 'Automatizar', linha: 'Automação industrial', texto: 'Projetos para a linha de produção.', msg: 'Olá! Quero falar sobre um projeto de automação.' },
};
type Id = keyof typeof CAMINHOS;
const OPCOES = (Object.keys(CAMINHOS) as Id[]).map((id) => ({ id, label: CAMINHOS[id].label }));

/** O caminho do visitante: do que ele precisa até a conversa com o vendedor. */
export function NeedPicker() {
  const [id, setId] = useState<Id>('aquecer');
  const c = CAMINHOS[id];
  return (
    <section className="listing" aria-labelledby="need-title">
      <div className="container">
        <h2 id="need-title" className="story-title reveal">
          O engenheiro acha a peça. O vendedor recebe a conversa.
        </h2>
        <p className="listing-text">Escolha o que o cliente da indústria precisa fazer.</p>
        <Tabs label="O que o cliente precisa" options={OPCOES} value={id} onChange={setId} />
        <ol className="path" key={id} aria-live="polite">
          <li>
            <span>Ele precisa</span>
            <b>{c.label}</b>
          </li>
          <li>
            <span>O site mostra</span>
            <b>{c.linha}</b>
            <p>{c.texto}</p>
          </li>
          <li>
            <span>O vendedor recebe</span>
            <p className="path-msg">
              <WhatsAppIcon size={20} />
              {c.msg}
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
