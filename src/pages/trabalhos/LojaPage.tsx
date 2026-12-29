import { CaseFacts, CaseFormula, CaseList, CaseResult, CaseSituation, CaseSteps, CaseTable } from '../../components/CaseStudy';
import { foto, fotoTopo, SalesPage } from '../../components/SalesPage';
import { caseData } from './shared';

export function LojaPage() {
  return (
    <SalesPage
      {...caseData('loja-do-zero-ao-full')}
      brand="Loja online, do zero ao Full"
      headline={['Do zero ao Full', 'em menos de 90 dias.']}
      lead="No Full, o estoque fica no galpão do Mercado Livre e o pedido sai mais rápido. Esta loja abriu do zero e chegou lá em menos de três meses."
      photo={fotoTopo('primeira-caixa', 'Pessoa segura uma caixa de papelão diante de uma parede de tijolos')}
      second={{ label: 'Ver o serviço', href: '/servicos/operacao-de-marketplaces/' }}
      demo={
        <CaseFacts
          items={[
            ['Período', 'Desde 2025'],
            ['Canal', 'Mercado Livre'],
            ['Trabalho', 'Margem, compra, reputação e campanha'],
            ['Resultado', 'Full liberado em menos de 90 dias'],
          ]}
        />
      }
      offer={{
        title: 'Vai abrir uma loja? Comece certo.',
        text: 'Conte o que você quer vender. Mostramos o caminho até as primeiras vendas e até o Full.',
        note: 'A primeira conversa é gratuita.',
        photo: foto('dona-loja', 'Dona de loja sorri de braços cruzados', '88%'),
      }}
    >
      <CaseSituation title="Loja nova começa em desvantagem." photo={foto('galpao', 'Caixas nas prateleiras de um galpão')}>
        <p>
          Quem abre uma loja no Mercado Livre começa sem reputação e sem histórico de vendas. O anúncio aparece menos, e o comprador
          desconfia de quem ainda não vendeu.
        </p>
        <p>
          O <b>Full</b> resolve boa parte disso. O vendedor envia o estoque para o galpão do Mercado Livre, que separa, embala e entrega.
          O prazo cai, e prazo curto pesa na busca e na decisão de quem compra.
        </p>
        <p>
          Só que o Full não é liberado para qualquer conta. Ele pede reputação, volume e giro: a loja precisa mostrar que vende, que cumpre
          prazo e que o estoque não fica parado. O plano foi montar a loja, desde o primeiro anúncio, para cumprir essas três exigências.
        </p>
      </CaseSituation>

      <CaseSteps
        title="Como a loja chegou lá."
        steps={[
          {
            title: 'Margem calculada produto por produto',
            body: (
              <p>
                Antes de anunciar, cada produto passou por uma conta de margem por SKU, o código de cada item. Entram o custo de compra, a
                comissão, o frete, o imposto e a embalagem. Produto que não deixa margem não se salva vendendo mais.
              </p>
            ),
            detail: (
              <CaseTable
                caption="Exemplo: um produto vendido por R$ 120"
                head={['Para onde vai', 'Conta', 'Valor']}
                rows={[
                  ['Custo do produto', 'preço pago ao fornecedor', 'R$ 48,00'],
                  ['Comissão', '16% de R$ 120', 'R$ 19,20'],
                  ['Frete', 'parte paga pela loja', 'R$ 18,00'],
                  ['Imposto', '6% de R$ 120', 'R$ 7,20'],
                  ['Embalagem', 'caixa, fita e etiqueta', 'R$ 2,00'],
                  ['Sobra', '21% do preço', 'R$ 25,60'],
                ]}
                note="Valores de exemplo, para mostrar a conta."
              />
            ),
          },
          {
            title: 'Compra e caixa no mesmo plano',
            body: (
              <>
                <p>
                  Uma loja pode vender bem e mesmo assim ficar sem caixa: o fornecedor cobra antes, e o marketplace paga depois. Por isso as
                  compras foram negociadas com os fornecedores olhando o fluxo de caixa, e o estoque foi reposto pelo ritmo de venda de
                  cada item:
                </p>
                <CaseFormula label="Estoque mínimo" top="vendas por dia × dias até a reposição chegar + folga" />
                <p>
                  Um exemplo: quem vende 4 peças por dia e espera 10 dias pelo fornecedor precisa comprar de novo quando ainda restam 40,
                  mais uma folga para a semana em que vender acima do normal. Comprar tarde deixa o anúncio sem estoque, e ele perde
                  posição na busca. Comprar cedo demais prende o dinheiro na prateleira.
                </p>
              </>
            ),
          },
          {
            title: 'Reputação antes de volume',
            body: (
              <p>
                O Mercado Livre mede a loja por três falhas, e cada uma pede um cuidado. Com poucos pedidos no começo, um único erro já pesa na
                conta.
              </p>
            ),
            detail: (
              <CaseList
                items={[
                  ['Reclamação', 'Anúncio que diz exatamente o que chega na caixa, e pós-venda que responde antes de virar disputa.'],
                  ['Cancelamento', 'Estoque do anúncio igual ao da prateleira, para nunca vender o que não tem.'],
                  ['Envio com atraso', 'Pedido separado e postado dentro do prazo, todos os dias.'],
                ]}
              />
            ),
          },
          {
            title: 'Campanha com limite de gasto',
            body: (
              <>
                <p>
                  Com a margem conhecida, dá para saber até quanto pagar por uma venda em anúncio. No exemplo acima sobram R$ 25,60: acima
                  disso, a campanha vende e dá prejuízo. É esse teto que diz quando uma campanha continua, diminui ou para.
                </p>
                <p>
                  O pós-venda e as tarefas repetidas ganharam automação, para o tempo do dia ir para compra, preço e atendimento.
                </p>
              </>
            ),
          },
        ]}
      />

      <CaseResult value="< 90 dias" title="da abertura da loja até a liberação do Full.">
        <p>
          A loja continua no ar com a mesma rotina: conta de margem antes de anunciar, compra pelo ritmo de venda e campanha com teto de
          gasto.
        </p>
        <p>O prazo de outra loja pode ser diferente. Ele depende do produto, do capital para estoque e das regras do Mercado Livre no momento.</p>
      </CaseResult>
    </SalesPage>
  );
}
