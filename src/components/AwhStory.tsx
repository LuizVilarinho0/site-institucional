import { IPhone } from './Devices';
import { Chat, Story, type StoryKit } from './Story';

/**
 * Cena do kairos AWH: a noite de quem avisa os clientes um por um (ou dispara tudo de uma vez) e a
 * mesma tarefa com o AWH.
 */

const CAPS: { text: string; sub?: string }[] = [
  { text: 'São 21h14 e ainda faltam 371 clientes.' },
  { text: 'Na pressa, vai o nome errado.' },
  { text: 'Aí você dispara para todos de uma vez.' },
  { text: 'E o número é bloqueado.', sub: 'Lá se foram a noite e o contato com 412 clientes.' },
  { text: 'Com o AWH, você escreve uma vez.' },
  { text: 'Cada cliente recebe com o próprio nome.' },
  { text: 'As mensagens saem aos poucos, no seu horário.' },
  { text: 'Você só responde quem se interessou.', sub: 'O resto da lista o AWH continua avisando por você.' },
];

const PLANILHA = ['Ana Beltrão', 'Carlos Menezes', 'Larissa Xavier', 'Paulo Nunes', 'Rita Campos'];
const ENVIOS = [
  ['Larissa Xavier', '10:20'],
  ['Paulo Nunes', '10:22'],
  ['Rita Campos', '10:25'],
];

const DUR = { a: 12.6, b: 14 };

function play({ t, q, cap, shot, pop, mark, count }: StoryKit) {
  const press = (sel: string, at: number) =>
    t.to(q(sel), { y: 5, '--tecla': 0, duration: 0.09, repeat: 1, yoyo: true, repeatDelay: 0.06, ease: 'none' }, at);
  const done = q('.sheet-row b:last-child');

  t.set(q('.n-bubble--2, .n-bubble--3, .n-block, .d-bubble, .send-row'), { autoAlpha: 0 }, 0)
    .set(done.slice(1), { autoAlpha: 0 }, 0)
    .set(q('.sheet-count'), { textContent: 39 }, 0)
    .set(q('.sheet-keys'), { autoAlpha: 1 }, 0);

  /* ---------- Capítulo 1: o que se perde ---------- */
  cap(0, 0.1, 3.5);
  shot('.shot--sheet', 0.1, 3.5);
  [1, 2].forEach((row, i) => {
    press('.key--c', 0.9 + i);
    press('.key--v', 1.2 + i);
    t.set(done[row], { autoAlpha: 1 }, 1.4 + i).set(q('.sheet-count'), { textContent: 40 + i }, 1.4 + i);
  });

  cap(1, 3.5, 6.8);
  shot('.shot--night', 3.5, 6.8);
  mark('.shot--night .chat-head .mark i', 4.2);
  mark('.n-bubble--1 .mark i', 4.6);
  pop('.n-bubble--2', 5.2);

  cap(2, 6.8, 9.2);
  t.set(q('.sheet-keys'), { autoAlpha: 0 }, 6.8);
  shot('.shot--sheet', 6.8, 9.2);
  done.slice(3).forEach((el, i) => t.set(el, { autoAlpha: 1 }, 7.5 + i * 0.12));
  count('.sheet-count', 41, 412, 7.4, 1.3, 'power1.in');

  cap(3, 9.2, DUR.a);
  shot('.shot--night', 9.2, DUR.a);
  t.fromTo(q('.n-block'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 9.8)
    .fromTo(q('.n-block > div'), { scale: 1.2 }, { scale: 1, duration: 0.5 }, 9.8)
    .fromTo(q('.shot--night .phone'), { x: 0 }, { x: 5, duration: 0.05, repeat: 9, yoyo: true, ease: 'none' }, 9.85);

  /* ---------- Capítulo 2: amanhece, e o que se ganha ---------- */
  const b = DUR.a;
  cap(4, b + 0.4, b + 4);
  shot('.shot--write', b + 0.4, b + 4);
  const names = q('.tpl-name > span');
  t.set(names, { autoAlpha: 0 }, b).set(names[0], { autoAlpha: 1 }, b);
  [1, 2, 0].forEach((n, i) => {
    const at = b + 1.6 + i * 0.6;
    t.to(names[[0, 1, 2][i]], { yPercent: -80, autoAlpha: 0, duration: 0.22, ease: 'power2.in' }, at).fromTo(
      names[n],
      { yPercent: 80, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 0.28, immediateRender: false },
      at + 0.22,
    );
  });

  cap(5, b + 4, b + 7);
  shot('.shot--day', b + 4, b + 7);
  pop('.d-bubble--1', b + 4.5);
  mark('.d-bubble--1 .mark i', b + 5.2);

  cap(6, b + 7, b + 10.4);
  shot('.shot--send', b + 7, b + 10.4);
  q('.send-row').forEach((el, i) =>
    t.fromTo(el, { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.4, immediateRender: false }, b + 7.6 + [0, 0.7, 1.7][i]),
  );
  count('.panel-count', 0, 170, b + 7.5, 2.4);
  t.fromTo(q('.panel-bar i'), { scaleX: 0 }, { scaleX: 170 / 295, duration: 2.4, ease: 'none' }, b + 7.5);

  cap(7, b + 10.4);
  shot('.shot--day', b + 10.4);
  // A resposta é o que importa: a mensagem enviada recua.
  t.to(q('.d-bubble--1'), { opacity: 0.45, duration: 0.4 }, b + 11);
  pop('.d-bubble--2', b + 11.1);
}

export function AwhStory() {
  return (
    <Story
      title="Quem avisa um por um perde a noite. Quem dispara tudo perde o número."
      summary="Cena animada. Primeiro, às 21h14, uma pessoa copia e cola a mesma mensagem para 412 clientes, erra o nome de um deles, dispara para todos de uma vez e tem o número bloqueado. Depois, com o kairos AWH, ela escreve uma vez, cada cliente recebe com o próprio nome, as mensagens saem aos poucos no horário comercial e ela só responde quem se interessou."
      caps={CAPS}
      chapters={['O problema', 'Com o kairos AWH']}
      dur={DUR}
      play={play}
    >
      <div className="shot shot--sheet">
        <div className="sheet-card">
          <p className="sheet-head">
            clientes.xlsx
            <span>
              <b className="sheet-count">41</b> de 412
            </span>
          </p>
          <ul>
            {PLANILHA.map((n) => (
              <li key={n} className="sheet-row">
                {n}
                <span>
                  <b>falta</b>
                  <b>enviada</b>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="sheet-keys">
          <kbd className="key--c">Ctrl C</kbd>
          <kbd className="key--v">Ctrl V</kbd>
        </p>
      </div>

      <div className="shot shot--phone shot--night">
        <IPhone tone="dark" bar="#1f2c34" time="21:14">
          <Chat name="Larissa Xavier" initials="LX" marked>
            <p className="bubble bubble--out n-bubble n-bubble--1">
              Bom dia,{' '}
              <span className="mark mark--erro">
                <i />
                Carlos
              </span>
              ! Aqui é a Marina, da Aurora Térmica. Em dezembro a revisão preventiva está com 15% de desconto.
              <time>21:14</time>
            </p>
            <p className="bubble bubble--in n-bubble n-bubble--2">
              Quem é Carlos? E isso são horas?
              <time>21:15</time>
            </p>
          </Chat>
          <div className="n-block">
            <div>
              <b>Número bloqueado</b>
              <span>Esta conta não pode mais usar o WhatsApp.</span>
              <i>OK</i>
            </div>
          </div>
        </IPhone>
      </div>

      <div className="shot shot--write">
        <div className="panel-card">
          <p className="panel-head">Mensagem da campanha</p>
          <p className="panel-tpl">
            Bom dia,{' '}
            <span className="tpl-name">
              <span>Larissa</span>
              <span>Paulo</span>
              <span>Rita</span>
            </span>
            ! Como vai? Aqui é a Marina, da Aurora Térmica. Em dezembro a revisão preventiva está com 15% de desconto.
          </p>
          <p className="panel-foot">Vai para 295 clientes que autorizaram.</p>
        </div>
      </div>

      <div className="shot shot--send">
        <div className="panel-card">
          <p className="panel-head">Revisão preventiva de dezembro</p>
          <p className="panel-num">
            <span>
              <b className="panel-count">170</b> de 295 enviadas
            </span>
            <span>próxima em 1 min</span>
          </p>
          <p className="panel-bar">
            <i />
          </p>
          <ul>
            {ENVIOS.map(([n, h]) => (
              <li key={n} className="send-row">
                {n}
                <span>enviada às {h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shot shot--phone shot--day" data-last>
        <IPhone tone="light" bar="#f6f5f3" time="10:24">
          <Chat name="Larissa Xavier" initials="LX">
            <p className="bubble bubble--out d-bubble d-bubble--1">
              Bom dia,{' '}
              <span className="mark">
                <i />
                Larissa
              </span>
              ! Como vai? Aqui é a Marina, da Aurora Térmica. Em dezembro a revisão preventiva está com 15% de desconto.
              <time>10:20</time>
            </p>
            <p className="bubble bubble--in d-bubble d-bubble--2">
              Oi, Marina! Quero sim. Tem vaga na quinta de manhã?
              <time>10:24</time>
            </p>
          </Chat>
        </IPhone>
      </div>
    </Story>
  );
}
