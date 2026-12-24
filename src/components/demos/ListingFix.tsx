import { useState, type ReactNode } from 'react';
import { Bottle } from './Bottle';
import { KairosDrop } from '../Brand';
import { Button } from '../ui';

type Item = 'foto' | 'titulo' | 'preco' | 'entrega' | 'pergunta';
const ITENS: Item[] = ['foto', 'titulo', 'preco', 'entrega', 'pergunta'];

/** O que a Kairos faz em cada ponto; aparece no lugar do erro depois do toque. */
const NOTA: Record<Item, string> = {
  foto: 'Foto clara, com o produto inteiro e as medidas.',
  titulo: 'Título com as palavras que o cliente digita na busca.',
  preco: 'Preço calculado para sobrar dinheiro em cada venda.',
  entrega: 'Estoque no Full, com reposição planejada.',
  pergunta: 'Resposta rápida, antes de o cliente comprar em outra loja.',
};

/** Um anúncio com cinco erros. Cada toque arruma um deles. */
export function ListingFix() {
  const [feitos, setFeitos] = useState<Item[]>([]);
  const pronto = feitos.length === ITENS.length;
  const ok = (i: Item) => feitos.includes(i);
  const arrumar = (i: Item) => setFeitos((f) => (f.includes(i) ? f : [...f, i]));

  const Ponto = ({ item, nome, antes, depois }: { item: Item; nome: string; antes: ReactNode; depois: ReactNode }) => (
    <button
      type="button"
      className={`fix fix--${item} ${ok(item) ? 'is-ok' : ''}`}
      aria-label={ok(item) ? `${nome}: arrumado. ${NOTA[item]}` : `Arrumar ${nome}`}
      aria-disabled={ok(item) || undefined}
      onClick={() => arrumar(item)}
    >
      <span className="fix-body">{ok(item) ? depois : antes}</span>
      {ok(item) ? (
        <span className="fix-note">
          <KairosDrop height={15} />
          {NOTA[item]}
        </span>
      ) : (
        <span className="fix-pin" aria-hidden="true" />
      )}
    </button>
  );

  return (
    <section className="listing" aria-labelledby="listing-title">
      <div className="container listing-grid">
        <div className="listing-copy">
          <h2 id="listing-title" className="story-title reveal">
            {pronto ? 'Agora, sim, ele está pronto.' : 'Este anúncio tem cinco erros.'}
          </h2>
          <p className="listing-text">
            {pronto ? 'É' : 'Toque em cada um para arrumar. É'} o que fazemos nos seus anúncios, todos os dias.
          </p>
          <p className="listing-count" aria-live="polite">
            <span className="listing-drops" aria-hidden="true">
              {ITENS.map((i, n) => (
                <KairosDrop key={i} height={30} fill={n < feitos.length ? 'var(--gold)' : 'var(--line-2)'} />
              ))}
            </span>
            {`${feitos.length} de ${ITENS.length} arrumados`}
          </p>
          <Button variant="outline" onClick={() => setFeitos(pronto ? [] : ITENS)}>
            {pronto ? 'Ver como era' : 'Arrumar tudo'}
          </Button>
        </div>

        <div className={`ad ${pronto ? 'is-ready' : ''}`}>
          {Ponto({
            item: 'foto',
            nome: 'a foto',
            antes: (
              <span className="ad-photo ad-photo--bad">
                <Bottle />
              </span>
            ),
            depois: (
              <span className="ad-photo">
                <Bottle />
                <span className="ad-size">27 cm</span>
              </span>
            ),
          })}
          <div className="ad-info">
            {Ponto({
              item: 'titulo',
              nome: 'o título',
              antes: <span className="ad-title">GARRAFA INOX PROMOÇÃO!!! ENVIO JÁ</span>,
              depois: <span className="ad-title">Garrafa térmica inox 1 litro, mantém quente por 12 horas</span>,
            })}
            {Ponto({
              item: 'preco',
              nome: 'o preço',
              antes: (
                <span className="ad-price">
                  R$ 99,90 <small className="is-bad">a loja perde R$ 3,07</small>
                </span>
              ),
              depois: (
                <span className="ad-price">
                  R$ 129,90 <small className="is-good">sobram R$ 17,93</small>
                </span>
              ),
            })}
            {Ponto({
              item: 'entrega',
              nome: 'a entrega',
              antes: <span className="ad-line is-bad">Chega em 9 dias úteis</span>,
              depois: <span className="ad-line is-good">Chega amanhã, enviado pelo Full</span>,
            })}
            {Ponto({
              item: 'pergunta',
              nome: 'a pergunta',
              antes: (
                <span className="ad-line">
                  “Cabe no suporte da bicicleta?” <em className="is-bad">Sem resposta há 3 dias</em>
                </span>
              ),
              depois: (
                <span className="ad-line">
                  “Cabe no suporte da bicicleta?” <em className="is-good">Cabe, sim! Ela tem 8 cm de largura.</em>
                </span>
              ),
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
