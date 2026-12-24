import { useEffect, useRef, useState } from 'react';
import { asset } from '../../data/content';

type Aluno = { id: string; nome: string; linha: number | null };
// As fotos são de modelos adultos, de banco de imagens. Nada aqui lê rostos de verdade.
const ALUNOS: Aluno[] = [
  { id: 'ana', nome: 'Ana', linha: 3 },
  { id: 'pedro', nome: 'Pedro', linha: 7 },
  { id: 'lia', nome: 'Lia', linha: 3 },
  { id: 'visita', nome: 'Visitante', linha: null },
];

const Rosto = ({ a }: { a: Aluno }) => <img src={asset(`/img/pessoas/rosto-${a.id}.webp`)} alt="" width={700} height={700} />;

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
