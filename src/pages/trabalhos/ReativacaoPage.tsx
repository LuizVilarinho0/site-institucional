import { CaseFacts, CaseFormula, CaseList, CaseResult, CaseSituation, CaseSteps, CaseTable } from '../../components/CaseStudy';
import { foto, fotoTopo, SalesPage } from '../../components/SalesPage';
import { caseData } from './shared';

export function ReativacaoPage() {
  return (
    <SalesPage
      {...caseData('reativacao-de-marketplaces')}
      brand="Reativação de quatro marketplaces"
      headline={['Quatro lojas paradas', 'voltaram a vender.']}
      lead="As contas na Shopee, na Amazon, no Magalu e na B2W existiam, mas não vendiam. Catálogo, preço e operação foram refeitos, nessa ordem."
      photo={fotoTopo('lojista-feliz', 'Lojista de avental sorri dentro da loja de roupas')}
      second={{ label: 'Ver o serviço', href: '/servicos/operacao-de-marketplaces/' }}
      demo={
        <CaseFacts
          items={[
            ['Período', '2023 a 2025'],
            ['Canais', 'Shopee, Amazon, Magalu e B2W (Americanas)'],
            ['Sistema', 'Bling, ligado aos quatro canais'],
            ['Resultado', 'Mais de R$ 2 milhões faturados no primeiro ano'],
          ]}
        />
      }
      offer={{
        title: 'Tem uma loja parada?',
        text: 'Mostre como ela está hoje. No diagnóstico, dizemos o que falta para voltar a vender.',
        note: 'A primeira conversa é gratuita.',
        photo: foto('lojista-bracos', 'O mesmo lojista, de braços cruzados, sorri na loja'),
      }}
    >
      <CaseSituation title="Conta aberta, loja parada." photo={foto('caixas', 'Caixas de papelão empilhadas')}>
        <p>
          Uma conta parada em marketplace perde força aos poucos. O anúncio que não vende cai na busca, o estoque informado deixa de
          bater com o da prateleira e o preço fica velho. Quando um pedido aparece, ele pode ser de um produto que já acabou, ou de uma
          venda que dá prejuízo.
        </p>
        <p>
          Nesta empresa de varejo havia dois problemas na base de tudo: o <b>catálogo estava desatualizado</b> e{' '}
          <b>não existia uma regra de preço</b>. Cada canal cobra uma comissão diferente e, sem fazer essa conta, ninguém sabia quanto
          sobrava em cada venda.
        </p>
        <p>
          Colocar verba de anúncio em um catálogo ruim só faz o problema aparecer mais rápido. Por isso a ordem foi catálogo, preço e
          operação.
        </p>
      </CaseSituation>

      <CaseSteps
        title="O que foi feito, passo a passo."
        steps={[
          {
            title: 'Catálogo recadastrado',
            body: (
              <p>
                O catálogo veio primeiro porque é ele que a busca do marketplace lê. Os produtos foram recadastrados nos quatro canais, com os
                dados que a plataforma usa para decidir a quem mostrar cada anúncio.
              </p>
            ),
            detail: (
              <CaseList
                items={[
                  ['Título', 'Produto, marca, modelo e medida, com as palavras que o comprador digita.'],
                  ['Categoria e ficha técnica', 'São elas que alimentam os filtros da busca. Campo vazio tira o produto do resultado de quem filtra.'],
                  ['Código de barras (GTIN)', 'Diz ao canal qual é o produto exato. Sem ele, o cadastro pode ser recusado ou ficar separado do catálogo.'],
                  ['Fotos e variações', 'Modelos e cores no mesmo anúncio. Assim as vendas e avaliações somam em um lugar só, em vez de se dividir.'],
                ]}
              />
            ),
          },
          {
            title: 'Preço calculado para cada canal',
            body: (
              <>
                <p>
                  Usar o mesmo preço nos quatro canais é ganhar em um e perder no outro. A conta passou a começar pela margem que a
                  empresa queria, e não pelo preço do concorrente:
                </p>
                <CaseFormula label="Preço" top="custo + embalagem + frete" bottom="1 − (comissão + imposto + margem)" />
                <p>
                  O concorrente entra depois, para responder outra pergunta: neste preço, vale a pena disputar este produto neste canal?
                  Quando o custo ou a comissão muda, a conta é refeita e o preço é atualizado.
                </p>
              </>
            ),
            detail: (
              <CaseTable
                caption="Exemplo: custo, embalagem e frete somam R$ 68, com 6% de imposto e 18% de margem"
                head={['Comissão do canal', 'A conta', 'Preço de venda', 'O que sobra']}
                rows={[
                  ['12%', '68 ÷ 0,64', 'R$ 106,25', 'R$ 19,13'],
                  ['16%', '68 ÷ 0,60', 'R$ 113,33', 'R$ 20,40'],
                  ['20%', '68 ÷ 0,56', 'R$ 121,43', 'R$ 21,86'],
                ]}
                note="Valores de exemplo. A comissão real muda por canal, categoria e tipo de anúncio."
              />
            ),
          },
          {
            title: 'Pedido, estoque e nota no Bling',
            body: (
              <>
                <p>
                  Com quatro lojas abertas, o maior risco é vender o que já acabou. O pedido cancelado por falta de estoque derruba a
                  reputação da conta inteira, e não só daquele anúncio. Por isso os quatro canais foram ligados ao Bling, o sistema de
                  gestão da empresa.
                </p>
                <p>
                  O que une tudo é o <b>SKU</b>, o código interno do produto. Ele precisa ser o mesmo no Bling e nos quatro anúncios. Com
                  isso certo, cada venda segue sozinha este caminho:
                </p>
              </>
            ),
            detail: (
              <ol className="cflow">
                <li>
                  <b>Venda</b> em qualquer um dos quatro canais
                </li>
                <li>
                  <b>Pedido</b> entra no Bling com os dados do cliente
                </li>
                <li>
                  <b>Estoque</b> baixa e é atualizado nos outros três
                </li>
                <li>
                  <b>Nota fiscal</b> é emitida e volta para o canal
                </li>
                <li>
                  <b>Etiqueta</b> liberada e pacote no prazo
                </li>
              </ol>
            ),
          },
          {
            title: 'Rotina de todos os dias',
            body: (
              <p>
                Reativar é a parte curta. O que mantém a loja de pé é a rotina: perguntas e mensagens respondidas, preços conferidos,
                estoque em dia e as vendas de cada canal acompanhadas todos os dias. O número do dia mostra onde mexer.
              </p>
            ),
            detail: (
              <CaseTable
                caption="Como ler um anúncio que não vai bem"
                head={['O que aparece', 'Onde olhar primeiro']}
                rows={[
                  ['Pouca visita', 'Título, categoria e foto principal'],
                  ['Visita sem venda', 'Preço, frete, descrição e avaliações'],
                  ['Venda com margem baixa', 'Comissão, frete e custo de compra'],
                  ['A mesma pergunta várias vezes', 'Informação que falta na ficha técnica'],
                ]}
              />
            ),
          },
        ]}
      />

      <CaseResult value="R$ 2 milhões+" title="faturados no primeiro ano, somando os quatro canais.">
        <p>Faturamento é o total vendido, antes de custos, impostos e comissões.</p>
        <p>
          Este trabalho é a base do nosso serviço de operação de marketplaces: primeiro catálogo, depois preço, depois operação ligada ao
          sistema. Anúncio pago só entra quando essas três partes estão de pé.
        </p>
      </CaseResult>
    </SalesPage>
  );
}
