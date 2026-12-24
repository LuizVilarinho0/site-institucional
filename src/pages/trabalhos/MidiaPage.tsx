import { BudgetSplit } from '../../components/demos/BudgetSplit';
import { SalesPage, TwoSides } from '../../components/SalesPage';
import { caseData } from './shared';

export function MidiaPage() {
  return (
    <SalesPage
      {...caseData('midia-paga-para-agencia')}
      brand="Mídia paga para clientes de agência"
      headline={['Clique não paga', 'as contas.']}
      lead="Acompanhamos todo dia os anúncios dos clientes de uma agência no Google, no Instagram e no Facebook, de olho no que virava venda."
      second={{ label: 'Ver planos', href: '/#planos' }}
      demo={<BudgetSplit />}
      demoNote="Valores de exemplo, para mostrar a diferença. Não são resultado de cliente."
      steps={{
        title: 'Como cuidamos de cada campanha.',
        items: [
          ['Olhar diário', 'Quanto custou cada clique e cada venda, todos os dias.'],
          ['Público certo', 'O anúncio aparece para quem tem mais chance de comprar.'],
          ['Anúncio que funciona', 'O que não traz resultado sai, e o que traz ganha mais verba.'],
          ['Relatório claro', 'O cliente vê quanto investiu e quanto voltou.'],
        ],
      }}
      offer={{
        title: 'Sua verba está virando venda?',
        text: 'Mostre suas campanhas de hoje. Dizemos para onde o dinheiro está indo e o que mudar primeiro.',
        note: 'A primeira conversa é gratuita.',
      }}
    >
      <TwoSides
        before="Os clientes da agência viam cliques e curtidas, mas não sabiam se o dinheiro investido voltava em vendas."
        after="Passamos a acompanhar custo e venda todos os dias, ajustando público, anúncio e verba, com relatório para cada cliente."
      />
    </SalesPage>
  );
}
