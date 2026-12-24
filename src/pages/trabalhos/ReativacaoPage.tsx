import { ChannelSwitch } from '../../components/demos/ChannelSwitch';
import { SalesPage, TwoSides } from '../../components/SalesPage';
import { caseData } from './shared';

export function ReativacaoPage() {
  return (
    <SalesPage
      {...caseData('reativacao-de-marketplaces')}
      brand="Reativação de quatro marketplaces"
      headline={['Quatro lojas paradas', 'voltaram a vender.']}
      lead="As contas na Shopee, Amazon, Magalu e B2W existiam, mas não vendiam. Colocamos as quatro para rodar juntas."
      second={{ label: 'Ver o serviço', href: '/servicos/operacao-de-marketplaces/' }}
      demo={<ChannelSwitch />}
      steps={{
        title: 'O que fez as lojas voltarem.',
        items: [
          ['Catálogo refeito', 'Anúncios corrigidos e completos nos quatro canais.'],
          ['Preço por canal', 'Cada loja com o seu preço, calculado pelo que sobra.'],
          ['Tudo em um lugar', 'Pedidos, estoque e notas fiscais ligados ao Bling.'],
          ['Acompanhamento diário', 'Atendimento e vendas olhados todos os dias.'],
        ],
      }}
      offer={{
        title: 'Tem uma loja parada?',
        text: 'Mostre como ela está hoje. No diagnóstico, dizemos o que falta para voltar a vender.',
        note: 'A primeira conversa é gratuita.',
      }}
    >
      <TwoSides
        before="Contas paradas, catálogo desatualizado e o mesmo preço em todo lugar, sem saber quanto sobrava em cada canal."
        after="Refizemos o catálogo, calculamos o preço de cada canal e ligamos tudo ao Bling. A partir daí, cuidamos da operação todos os dias."
      />
    </SalesPage>
  );
}
