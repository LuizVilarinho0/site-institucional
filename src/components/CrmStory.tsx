import type { CSSProperties } from 'react';
import { IPhone } from './Devices';
import { Chat, Story, type StoryKit } from './Story';

/**
 * Cena do Kairos CRM: um cliente bom para de comprar e ninguém percebe; com o CRM, ele sobe na lista
 * de quem ligar e volta a comprar.
 *
 * As notas seguem a regra do sistema: empresa que compra bem tem 70 pontos e, com 60 dias sem comprar,
 * ganha mais 20; quem ficou sem vendedor ganha mais 10. Empresas e valores são os fictícios da demonstração.
 */

const CAPS: { text: string; sub?: string }[] = [
  { text: 'O seu ERP guarda 320 clientes.' },
  { text: 'Um deles parou de comprar.' },
  { text: 'Passam sete meses e o ERP não avisa.' },
  { text: 'Ele já compra do concorrente.', sub: 'Eram R$\u00a040.483 por ano, e ninguém viu sair.' },
  { text: 'O Kairos CRM lê o ERP e mostra quem esfriou.' },
  { text: 'O vendedor liga já sabendo a história.' },
  { text: 'O negócio anda até fechar.' },
  { text: 'E a meta fica mais perto.', sub: 'O cliente voltou antes de procurar o concorrente.' },
];

/** Código, cliente e última nota. A linha da Lua Nova é a que ninguém vê. */
const ERP = [
  ['100113', 'BORRACHAS MATA VERDE', '11/12'],
  ['100153', 'MANUTENCAO IPE', '09/12'],
  ['100290', 'PLASTICOS TECNO', '14/12'],
  ['100664', 'MANUT. BANDEIRANTE', '02/12'],
  ['100871', 'QUIMICA ARAPUA', '10/12'],
  ['100912', 'CERAMICA TAQUARI', '08/12'],
  ['101016', 'EQUIPAMENTOS VEGA', '15/12'],
  ['101033', 'MOINHOS OURO FINO', '12/12'],
  ['101048', 'EMBALAGENS VENTURA', '04/12'],
  ['101061', 'PLASTICOS LUA NOVA', '23/10'],
  ['101171', 'EMBALAG. TROPICAL', '11/12'],
  ['101290', 'PLAST. SANTA CLARA', '07/12'],
];
const LUA_NOVA = 9;
const MESES = ['nov', 'dez', 'jan', 'fev', 'mar', 'abr', 'mai'];

const LISTA: [nome: string, motivo: string, nota: number][] = [
  ['Plásticos Lua Nova', 'sem comprar há 62 dias', 100],
  ['Manutenção Ômega', 'sem comprar há 4 meses', 90],
  ['Alimentos Capixaba', 'sem comprar há 5 meses', 90],
  ['Máquinas Serrana', 'sem comprar há 3 meses', 90],
];
const ETAPAS = ['Contato feito', 'Orçamento', 'Negociação', 'Ganho'];

const DUR = { a: 12.8, b: 15 };

function play({ t, q, cap, shot, pop, mark, count }: StoryKit) {
  t.set(q('.c-bubble, .goal-plus'), { autoAlpha: 0 }, 0)
    .set(q('.crm-month'), { opacity: 0.22 }, 0)
    .set(q('.row-alert'), { scaleX: 0 }, 0);

  /* ---------- Capítulo 1: o que se perde ---------- */
  // A consulta do ERP passa rápido demais para alguém notar uma linha.
  cap(0, 0.1, 3.2);
  shot('.shot--roll', 0.1, 6.2);
  t.fromTo(q('.erp-roll ul'), { yPercent: 0 }, { yPercent: (-100 * (LUA_NOVA - 2)) / ERP.length, duration: 2.4, ease: 'power2.inOut' }, 0.8);

  cap(1, 3.2, 6.2);
  t.to(q('.erp-row:not(.is-lost)'), { opacity: 0.3, duration: 0.4 }, 3.6);
  mark('.row-alert', 3.7);

  cap(2, 6.2, 9.4);
  shot('.shot--days', 6.2, 9.4);
  count('.crm-days', 0, 213, 6.8, 1.9);
  t.to(q('.crm-month'), { opacity: 1, duration: 0.15, stagger: 0.27, ease: 'none' }, 6.95);

  cap(3, 9.4, DUR.a);
  shot('.shot--lost', 9.4, DUR.a);
  pop('.c-bubble--1', 9.9);
  pop('.c-bubble--2', 10.8);
  mark('.c-bubble--2 .mark i', 11.4);

  /* ---------- Capítulo 2: o que se ganha ---------- */
  const b = DUR.a;
  cap(4, b + 0.4, b + 4.2);
  shot('.shot--rank', b + 0.4, b + 4.2);
  const rows = q('.rank-row');
  t.set(rows[0], { yPercent: 300 }, b).set(rows.slice(1), { yPercent: -100 }, b);
  t.fromTo(q('.rank-row--up .ring'), { '--n': 80 }, { '--n': 100, duration: 0.7, immediateRender: false }, b + 1.5);
  count('.rank-row--up .ring b', 80, 100, b + 1.5, 0.7);
  t.to(rows[0], { yPercent: 0, duration: 1, ease: 'power3.inOut' }, b + 1.9)
    .to(rows.slice(1), { yPercent: 0, duration: 0.8, ease: 'power3.inOut', stagger: -0.08 }, b + 2)
    .fromTo(q('.rank-row--up'), { '--glow': 0 }, { '--glow': 1, duration: 0.4, immediateRender: false }, b + 1.4);

  cap(5, b + 4.2, b + 7.6);
  shot('.shot--file', b + 4.2, b + 7.6);
  q('.file-row').forEach((el, i) =>
    t.fromTo(el, { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.4, immediateRender: false }, b + 4.8 + i * 0.35),
  );
  mark('.file-row .mark i', b + 5.9);
  t.fromTo(q('.file-call'), { scale: 1 }, { scale: 0.93, duration: 0.12, repeat: 1, yoyo: true, ease: 'power1.inOut' }, b + 6.7);

  cap(6, b + 7.6, b + 11);
  shot('.shot--deal', b + 7.6, b + 11);
  t.set(q('.deal'), { y: 0, yPercent: 0, '--won': 0 }, b + 7.5);
  [1, 2, 3].forEach((step, i) => t.to(q('.deal'), { yPercent: 100 * step, duration: 0.5, ease: 'power3.inOut' }, b + 8.4 + i * 0.65));
  t.to(q('.deal'), { '--won': 1, duration: 0.3 }, b + 10.1);

  cap(7, b + 11);
  shot('.shot--goal', b + 11);
  pop('.goal-plus', b + 11.7);
  count('.goal-sold', 198400, 216900, b + 12, 1.2, 'power2.out');
  count('.goal-day', 5943, 3300, b + 12, 1.2, 'power2.out');
  t.fromTo(q('.shot--goal .panel-bar i'), { scaleX: 0.827 }, { scaleX: 0.904, duration: 1.2, ease: 'power2.out', immediateRender: false }, b + 12);
}

/** Nota de prioridade, igual à do sistema: um anel que enche até 100. */
function Ring({ n }: { n: number }) {
  return (
    <span className="ring" style={{ '--n': n } as CSSProperties}>
      <b>{n}</b>
    </span>
  );
}

export function CrmStory() {
  return (
    <Story
      title={"O cliente não avisa quando vai embora. O\u00a0Kairos CRM mostra."}
      summary="Cena animada. Primeiro, uma empresa consulta 320 clientes no ERP. A Plásticos Lua Nova para de comprar, passam sete meses sem nenhum aviso e, quando o vendedor escreve, ela já compra do concorrente. Depois, com o Kairos CRM lendo o ERP, a mesma cliente sobe para o topo da lista de quem ligar ao passar de 60 dias sem comprar, o vendedor liga com o histórico na tela, o negócio anda no funil até ser ganho e a meta do mês fica mais perto."
      caps={CAPS}
      chapters={['O problema', 'Com o Kairos CRM']}
      dur={DUR}
      play={play}
    >
      <div className="shot shot--roll">
        <div className="erp">
          <p className="erp-title">
            ERP: Consulta de clientes
            <span>
              <i />
              <i />
              <i />
            </span>
          </p>
          <p className="erp-menu">
            <span>Cadastros</span>
            <span>Vendas</span>
            <span>Estoque</span>
            <span>Financeiro</span>
          </p>
          <p className="erp-tools">
            <span>F2 Buscar</span>
            <span>F5 Atualizar</span>
            <span>F9 Imprimir</span>
          </p>
          <p className="erp-row erp-cols">
            <span>Código</span>
            <span>Cliente</span>
            <span>Últ. nota</span>
          </p>
          <div className="erp-roll">
            <ul>
              {ERP.map(([codigo, nome, data], i) => (
                <li key={codigo} className={`erp-row ${i === LUA_NOVA ? 'is-lost' : ''}`}>
                  {i === LUA_NOVA && <i className="row-alert" />}
                  <span>{codigo}</span>
                  <span>{nome}</span>
                  <span>{data}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="erp-status">
            <span>320 registros</span>
            <span>Pronto</span>
          </p>
        </div>
      </div>

      <div className="shot shot--days">
        <div className="panel-card">
          <p className="panel-head">Plásticos Lua Nova</p>
          <p className="crm-days">213</p>
          <p className="crm-days-label">dias sem comprar</p>
          <p className="crm-months">
            {MESES.map((m) => (
              <span key={m} className="crm-month">
                {m}
              </span>
            ))}
          </p>
        </div>
      </div>

      <div className="shot shot--phone shot--lost">
        <IPhone tone="dark" bar="#1f2c34" time="10:12">
          <Chat name="Renato, da Lua Nova" initials="RL">
            <p className="bubble bubble--out c-bubble c-bubble--1">
              Oi, Renato! Quanto tempo. Precisa repor as coleiras da extrusora?
              <time>10:09</time>
            </p>
            <p className="bubble bubble--in c-bubble c-bubble--2">
              Oi! Já fechamos com{' '}
              <span className="mark mark--erro">
                <i />
                outro fornecedor
              </span>
              . Faz meses que ninguém daí me liga.
              <time>10:12</time>
            </p>
          </Chat>
        </IPhone>
      </div>

      <div className="shot shot--rank">
        <div className="panel-card">
          <p className="panel-head">Oportunidades</p>
          <ul className="rank">
            {LISTA.map(([nome, motivo, nota], i) => (
              <li key={nome} className={`rank-row ${i === 0 ? 'rank-row--up' : ''}`}>
                <Ring n={nota} />
                <p>
                  <b>{nome}</b>
                  <span>{motivo}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shot shot--file">
        <div className="panel-card">
          <div className="file-head">
            <Ring n={100} />
            <p>
              <b>Plásticos Lua Nova</b>
              <span>Renato, compras</span>
            </p>
          </div>
          <dl>
            <div className="file-row">
              <dt>Última compra</dt>
              <dd>há 62 dias</dd>
            </div>
            <div className="file-row">
              <dt>Compra</dt>
              <dd>
                <span className="mark">
                  <i />
                  Coleiras cerâmicas
                </span>
              </dd>
            </div>
            <div className="file-row">
              <dt>Em 12 meses</dt>
              <dd>R$ 40.483</dd>
            </div>
          </dl>
          <p className="file-actions">
            <span className="file-call">Ligar</span>
            <span>WhatsApp</span>
          </p>
        </div>
      </div>

      <div className="shot shot--deal">
        <div className="panel-card">
          <p className="panel-head">Funil de vendas</p>
          <div className="deal-track">
            <ul>
              {ETAPAS.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
            <p className="deal">
              <b>Lua Nova</b>
              <span>R$ 18.500</span>
            </p>
          </div>
        </div>
      </div>

      <div className="shot shot--goal" data-last>
        <div className="panel-card">
          <p className="panel-head">Meta do mês</p>
          <p className="goal-num">
            R$ <b className="goal-sold">216.900</b>
          </p>
          <p className="goal-of">
            de R$ 240.000
            <span className="goal-plus">+ R$ 18.500 da Lua Nova</span>
          </p>
          <p className="panel-bar">
            <i />
          </p>
          <p className="goal-left">
            Faltam{' '}
            <b>
              R$ <span className="goal-day">3.300</span>
            </b>{' '}
            por dia útil
          </p>
        </div>
      </div>
    </Story>
  );
}
