import { ArrowIcon } from '../../components/Icons';
import { ListingFix } from '../../components/demos/ListingFix';
import { PriceStrip } from '../../components/demos/PriceStrip';
import { caseUrl } from '../../components/Results';
import { SalesPage } from '../../components/SalesPage';
import { brandLogos } from '../../data/content';
import { serviceData } from './shared';

const FAQ = [
  {
    q: 'As contas continuam sendo minhas?',
    a: 'Sim. As contas, os dados e o relacionamento com os marketplaces continuam no seu CNPJ. A Kairos entra com acesso de operação.',
  },
  {
    q: 'Em quais marketplaces vocês trabalham?',
    a: 'Mercado Livre, Shopee, Amazon e Magalu. Dá para começar por um só e abrir os outros depois.',
  },
  {
    q: 'Tem fidelidade?',
    a: 'Não. O contrato é mensal, com aviso prévio de 30 dias e sem multa.',
  },
  {
    q: 'O que fica fora do valor da gestão?',
    a: 'A verba dos anúncios pagos, as tarifas dos marketplaces e o frete. Esses valores você paga direto a cada canal.',
  },
];

const RESULTADOS = [
  {
    antes: 'Mais de',
    valor: 'R$ 2 milhões',
    texto: 'Faturados no primeiro ano, com contas que estavam paradas na Shopee, Amazon, Magalu e B2W.',
    slug: 'reativacao-de-marketplaces',
    link: 'Ver a reativação',
  },
  {
    antes: 'Menos de',
    valor: '90 dias',
    texto: 'Foi o tempo entre abrir uma loja do zero no Mercado Livre e ser aceita no Full.',
    slug: 'loja-do-zero-ao-full',
    link: 'Ver a loja nova',
  },
];

/** Serviço "Operação de marketplaces": a conta de cada venda no topo e um anúncio para arrumar. */
export function MarketplacesPage() {
  const { service, ...d } = serviceData('operacao-de-marketplaces');
  return (
    <SalesPage
      {...d}
      brand={service.title}
      headline={['Vendeu bem.', 'Sobrou quanto?']}
      lead="A Kairos cuida dos seus anúncios, preços, campanhas e entregas nos marketplaces, sempre de olho no que sobra de cada venda."
      second={{ label: 'Ver planos', href: '/#planos' }}
      demo={<PriceStrip />}
      demoNote="Valores de exemplo. No diagnóstico, fazemos essa conta com os seus produtos."
      steps={{
        title: 'Do primeiro acesso ao relatório do mês.',
        items: [
          ['Diagnóstico', 'Olhamos suas contas, seus anúncios e quanto sobra em cada produto.'],
          ['Plano de 90 dias', 'Você recebe a lista do que fazer, começando pelo que traz mais resultado.'],
          ['Rotina diária', 'Cuidamos de anúncio, preço, campanha, reposição e atendimento.'],
          ['Relatório do mês', 'Você vê quanto vendeu, quanto sobrou e o que muda no mês seguinte.'],
        ],
      }}
      faq={FAQ}
      offer={{
        title: 'Descubra onde o seu dinheiro some.',
        text: 'No diagnóstico, analisamos até 2 canais e 200 produtos. Em 7 dias úteis, você recebe quanto sobra em cada um e um plano de 90 dias.',
        note: 'A primeira conversa é gratuita.',
      }}
    >
      <ListingFix />

      <section className="proof" aria-labelledby="proof-title">
        <div className="container">
          <h2 id="proof-title" className="story-title reveal">
            Já fizemos isso com lojas de verdade.
          </h2>
          <div className="proof-grid">
            {RESULTADOS.map((r) => (
              <a key={r.slug} className="proof-card reveal" href={caseUrl(r.slug)}>
                <strong>
                  <small>{r.antes}</small> {r.valor}
                </strong>
                <span>{r.texto}</span>
                <b>
                  {r.link} <ArrowIcon size={18} />
                </b>
              </a>
            ))}
          </div>
          <ul className="proof-logos reveal" aria-label="Marketplaces em que operamos">
            {brandLogos.slice(0, 4).map((l) => (
              <li key={l.name}>
                <img src={l.src} alt={l.wordmark ? l.name : ''} loading="lazy" />
                {!l.wordmark && l.name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SalesPage>
  );
}
