import { useEffect, useRef, useState } from 'react';

type Aluno = { id: string; nome: string; linha: number | null; pele: string; cabelo: string; roupa: string; corte: 'curto' | 'longo' | 'cacho' | 'bone' };
const ALUNOS: Aluno[] = [
  { id: 'ana', nome: 'Ana', linha: 3, pele: '#c98d63', cabelo: '#2a1a14', roupa: '#d9a23f', corte: 'longo' },
  { id: 'pedro', nome: 'Pedro', linha: 7, pele: '#f0c4a0', cabelo: '#7a4a22', roupa: '#4f8f88', corte: 'curto' },
  { id: 'lia', nome: 'Lia', linha: 3, pele: '#7d4e33', cabelo: '#17100d', roupa: '#c8655b', corte: 'cacho' },
  { id: 'novo', nome: 'Visitante', linha: null, pele: '#e2ad85', cabelo: '#2b2b30', roupa: '#7b8290', corte: 'bone' },
];

function Rosto({ a }: { a: Aluno }) {
  return (
    <svg viewBox="0 0 120 130" aria-hidden="true">
      {a.corte === 'longo' && <path d="M24 58c0-30 16-44 36-44s36 14 36 44v44H24Z" fill={a.cabelo} />}
      {a.corte === 'cacho' && <g fill={a.cabelo}>{[[30, 48], [36, 28], [54, 17], [74, 20], [88, 34], [92, 52], [28, 66], [93, 68]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="16" />)}</g>}
      <path d="M14 130c2-24 20-32 46-32s44 8 46 32Z" fill={a.roupa} />
      <path d="M49 84h22v18c0 7-22 7-22 0Z" fill={a.pele} />
      <path d="M49 88c6 6 16 6 22 0v7c-6 5-16 5-22 0Z" fill="#000" opacity=".12" />
      <path d="M32 56c0-20 12-30 28-30s28 10 28 30c0 22-12 36-28 36S32 78 32 56Z" fill={a.pele} />
      {a.corte === 'curto' && <path d="M30 56c-4-28 12-42 32-42 18 0 31 12 28 40-4-12-10-17-18-19-14 4-30 3-36 6-3 4-5 9-6 15Z" fill={a.cabelo} />}
      {a.corte === 'longo' && <path d="M30 60c0-26 10-36 30-36s30 10 30 36c-6-14-12-20-20-24-8 10-28 10-40 24Z" fill={a.cabelo} />}
      {a.corte === 'cacho' && <path d="M32 52c2-14 12-22 28-22s26 8 28 22c-10-10-44-12-56 0Z" fill={a.cabelo} />}
      {a.corte === 'bone' && (
        <g fill={a.cabelo}>
          <path d="M30 48c0-20 13-31 30-31s30 11 30 31Z" />
          <path d="M28 44h50c16 0 26 4 28 9H28Z" fill="#d9a23f" />
        </g>
      )}
      <g fill="#1c1512">
        <circle cx="49" cy="60" r="3.4" />
        <circle cx="71" cy="60" r="3.4" />
      </g>
      <path d="M51 75c5 5 13 5 18 0" fill="none" stroke="#1c1512" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

const resultado = (a: Aluno) =>
  a.linha === 3
    ? { tipo: 'ok', titulo: `${a.nome} pode embarcar`, texto: 'Linha 3, a dela. Embarque registrado.' }
    : a.linha
      ? { tipo: 'erro', titulo: `${a.nome} é da Linha ${a.linha}`, texto: 'Ônibus errado. O motorista é avisado antes de sair.' }
      : { tipo: 'aviso', titulo: 'Rosto não cadastrado', texto: 'Sem embarque automático. O motorista confere.' };

/** A porta do ônibus da Linha 3: escolha quem chega e veja a câmera decidir. */
export function BusCamera() {
  const [aluno, setAluno] = useState(ALUNOS[0]);
  const [lendo, setLendo] = useState(false);
  const [lista, setLista] = useState<string[]>(['ana']);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const chegar = (a: Aluno) => {
    clearTimeout(timer.current);
    setAluno(a);
    setLendo(true);
    timer.current = window.setTimeout(() => {
      setLendo(false);
      setLista((l) => [a.id, ...l.filter((x) => x !== a.id)]);
    }, 1100);
  };
  const r = resultado(aluno);
  return (
    <div data-tone="light" className="demo bus">
      <div className="bus-grid">
        <div className={`cam ${lendo ? 'is-reading' : `is-${r.tipo}`}`}>
          <p className="cam-tag">Porta do ônibus, Linha 3</p>
          <div className="cam-face" key={aluno.id}>
            <Rosto a={aluno} />
            <i aria-hidden="true" />
          </div>
          <p className="cam-result" aria-live="polite">
            {lendo ? (
              <b>Conferindo o rosto</b>
            ) : (
              <>
                <b>{r.titulo}</b>
                {r.texto}
              </>
            )}
          </p>
        </div>
        <div className="bus-side">
          <h2>Quem está chegando?</h2>
          <div className="bus-kids">
            {ALUNOS.map((a) => (
              <button key={a.id} type="button" aria-pressed={a === aluno} onClick={() => chegar(a)}>
                <Rosto a={a} />
                {a.nome}
              </button>
            ))}
          </div>
          <h3>Registro da viagem</h3>
          <ul className="bus-log">
            {lista.map((id) => {
              const a = ALUNOS.find((x) => x.id === id)!;
              const { tipo } = resultado(a);
              return (
                <li key={id} className={`is-${tipo}`}>
                  {a.nome}
                  <b>{tipo === 'ok' ? 'Embarcou' : tipo === 'erro' ? 'Ônibus errado' : 'A conferir'}</b>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
