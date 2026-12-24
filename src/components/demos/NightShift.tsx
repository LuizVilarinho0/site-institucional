import { useState, type CSSProperties } from 'react';
import { CheckIcon } from '../Icons';
import { Slider } from './Slider';

const TAREFAS = [
  { h: 19, t: 'Cópia de segurança feita', d: 'Os dados do dia ficam guardados.' },
  { h: 22, t: 'Preços conferidos', d: 'Cada canal com o preço que você definiu.' },
  { h: 25, t: 'Estoque baixo encontrado', d: 'O aviso já está na mesa de quem compra.' },
  { h: 28, t: 'Pedidos lançados', d: 'As vendas da noite entraram no sistema.' },
  { h: 31, t: 'Relatório pronto', d: 'Chega antes do primeiro café.' },
];
const hora = (h: number) => `${String(Math.floor(h) % 24).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;

/** Passe a noite: o sistema trabalha enquanto a empresa está fechada. */
export function NightShift() {
  const [h, setH] = useState(18);
  const feitas = TAREFAS.filter((x) => x.h <= h).length;
  return (
    <section className="listing" aria-labelledby="night-title">
      <div className="container">
        <div className="night" style={{ '--dawn': Math.max(0, (h - 28) / 4) } as CSSProperties}>
          <div className="night-head">
            <h2 id="night-title" className="story-title">
              Você fecha a empresa. Ele continua.
            </h2>
            <p className="night-clock" aria-hidden="true">
              {hora(h)}
            </p>
          </div>
          <Slider label="Hora da noite" text={`${hora(h)}, ${feitas} de ${TAREFAS.length} tarefas feitas`} min={18} max={32} step={0.5} value={h} onChange={setH} />
          <p className="night-hint">Arraste para passar a noite. As tarefas são exemplos: as suas, você escolhe.</p>
          <ol className="night-list">
            {TAREFAS.map((x) => (
              <li key={x.h} className={x.h <= h ? 'is-on' : undefined}>
                <span>
                  {hora(x.h)}
                  {x.h <= h && <CheckIcon size={15} />}
                </span>
                <b>{x.t}</b>
                <p>{x.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
