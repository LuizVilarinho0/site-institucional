import { StoreTimeline } from '../../components/demos/StoreTimeline';
import { SalesPage, TwoSides } from '../../components/SalesPage';
import { caseData } from './shared';

export function LojaPage() {
  return (
    <SalesPage
      {...caseData('loja-do-zero-ao-full')}
      brand="Loja online, do zero ao Full"
      headline={['Do zero ao Full', 'em menos de 90 dias.']}
      lead="No Full, o estoque fica no galpão do Mercado Livre e o pedido sai mais rápido. Esta loja abriu do zero e chegou lá em menos de três meses."
      second={{ label: 'Ver o serviço', href: '/servicos/operacao-de-marketplaces/' }}
      demo={<StoreTimeline />}
      demoNote="Linha do tempo ilustrativa. O resultado, menos de 90 dias até o Full, é real."
      steps={{
        title: 'O que sustenta uma loja nova.',
        items: [
          ['Preço que deixa lucro', 'A conta é feita produto por produto, antes de anunciar.'],
          ['Caixa sob controle', 'Entradas, saídas e compras acompanhadas de perto.'],
          ['Estoque na hora certa', 'Fornecedor negociado e reposição planejada.'],
          ['Cliente bem atendido', 'Campanha, pós-venda e resposta no prazo.'],
        ],
      }}
      offer={{
        title: 'Vai abrir uma loja? Comece certo.',
        text: 'Conte o que você quer vender. Mostramos o caminho até as primeiras vendas e até o Full.',
        note: 'A primeira conversa é gratuita.',
      }}
    >
      <TwoSides
        before="Loja nova não tem reputação nem histórico. O Mercado Livre só libera o Full para quem vende, entrega no prazo e gira o estoque."
        after="Montamos a loja desde o primeiro anúncio, com preço, caixa, compras e campanhas acompanhados de perto."
      />
    </SalesPage>
  );
}
