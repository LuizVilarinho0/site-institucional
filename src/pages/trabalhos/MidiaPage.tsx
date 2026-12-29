import { AdsMetrics, AdsReading, CaseFacts, CaseList, CaseResult, CaseSituation, CaseSteps } from '../../components/CaseStudy';
import { foto, fotoTopo, SalesPage } from '../../components/SalesPage';
import { caseData } from './shared';

export function MidiaPage() {
  return (
    <SalesPage
      {...caseData('midia-paga-para-agencia')}
      brand="Mídia paga para clientes de agência"
      headline={['Clique não paga', 'as contas.']}
      lead="Acompanhamento diário dos anúncios dos clientes de uma agência no Google, no Instagram e no Facebook, de olho no que virava venda."
      photo={fotoTopo('no-telefone', 'Homem olha para o celular na rua')}
      second={{ label: 'Ver o serviço', href: '/servicos/trafego-pago/' }}
      demo={
        <CaseFacts
          items={[
            ['Período', '2025 a 2026'],
            ['Canais', 'Google Ads e Meta Ads (Instagram e Facebook)'],
            ['Contas', 'Clientes atendidos pela agência'],
            ['Papel', 'Acompanhamento diário, apoio nos ajustes e contato com o cliente'],
          ]}
        />
      }
      offer={{
        title: 'Sua verba está virando venda?',
        text: 'Mostre suas campanhas de hoje. Dizemos para onde o dinheiro está indo e o que mudar primeiro.',
        note: 'A primeira conversa é gratuita.',
        photo: foto('resultado-bom', 'Mulher sorri diante do notebook em uma reunião'),
      }}
    >
      <CaseSituation title="Muito número, pouca resposta." photo={foto('grafico', 'Celular mostra um gráfico de barras')}>
        <p>
          O painel de anúncios mostra dezenas de números. Os que mais enchem os olhos, como alcance, curtida e clique, são também os que
          menos dizem se o dinheiro voltou.
        </p>
        <p>
          Em uma agência isso se multiplica: cada cliente tem a sua verba, o seu público e o seu objetivo. Um quer venda na loja virtual,
          outro quer contato no WhatsApp. O que é bom para um pode ser ruim para o outro.
        </p>
        <p>
          O trabalho era ligar as duas pontas, <b>o que foi gasto e o que foi vendido</b>, e usar isso para decidir o próximo ajuste de cada
          campanha.
        </p>
      </CaseSituation>

      <CaseSteps
        title="Como as campanhas eram cuidadas."
        steps={[
          {
            title: 'Quatro números, todos os dias',
            body: (
              <p>
                O acompanhamento diário seguia quatro números, em ordem: o anúncio chama atenção, traz gente por um preço bom, vira venda e
                se paga. Quando um deles falha, os seguintes também caem.
              </p>
            ),
            detail: <AdsMetrics />,
          },
          {
            title: 'Leitura em conjunto',
            body: (
              <p>
                Sozinho, nenhum desses números decide nada. Clique barato que não compra sai caro, e um CPC alto pode valer a pena se a venda
                for boa. É a combinação que mostra onde está o problema.
              </p>
            ),
            detail: <AdsReading />,
          },
          {
            title: 'Um ajuste de cada vez',
            body: (
              <p>
                Mudar tudo no mesmo dia impede de saber o que funcionou. Além disso, uma mudança grande faz o Meta Ads recomeçar a fase de
                aprendizado, e o custo por venda oscila até ela terminar. Os ajustes se dividiam em três frentes:
              </p>
            ),
            detail: (
              <CaseList
                items={[
                  ['Público', 'Quem vê o anúncio: região, interesse, quem já visitou o site e quem já comprou.'],
                  ['Criativo', 'A imagem, o vídeo e o texto. Costuma ser o que mais muda o resultado, e é o que cansa mais rápido.'],
                  ['Orçamento', 'A verba sai do que não traz venda e vai para o que traz, aos poucos.'],
                ]}
              />
            ),
          },
          {
            title: 'Relatório que o cliente entende',
            body: (
              <p>
                O cliente da agência não precisa saber o que é CPA. Ele precisa saber quanto investiu, quanto voltou, o que foi mudado e o que
                vem depois. Era essa a conversa, com a análise de desempenho por trás.
              </p>
            ),
          },
        ]}
      />

      <CaseResult title="O que trouxemos para a Kairos.">
        <p>
          Os resultados pertencem aos clientes da agência, por isso não publicamos números aqui. O que veio com a gente foi o método: medir
          antes de anunciar, olhar todos os dias e decidir pela venda, não pelo clique.
        </p>
        <p>É assim que cuidamos hoje do tráfego pago de quem contrata a Kairos.</p>
      </CaseResult>
    </SalesPage>
  );
}
