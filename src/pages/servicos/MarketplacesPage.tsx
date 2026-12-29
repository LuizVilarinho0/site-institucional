import { CaseFlow, CaseFormula, CaseTable, Topic } from '../../components/CaseStudy';
import { ArrowIcon } from '../../components/Icons';
import { PriceStrip } from '../../components/demos/PriceStrip';
import { foto, fotoTopo, SalesPage } from '../../components/SalesPage';
import { caseUrl } from '../../lib/urls';
import { serviceData } from './shared';

const RESULTADOS = [
  {
    antes: 'Mais de',
    valor: 'R$ 2 milhões',
    texto: 'Faturados no primeiro ano por contas que estavam paradas.',
    slug: 'reativacao-de-marketplaces',
    link: 'Ver a reativação',
    foto: foto('caixas', ''),
  },
  {
    antes: 'Menos de',
    valor: '90 dias',
    texto: 'Foi o que uma loja nova levou entre abrir no Mercado Livre e ser aceita no Full.',
    slug: 'loja-do-zero-ao-full',
    link: 'Ver a loja nova',
    foto: foto('pacote', ''),
  },
];

/** Serviço "Operação de marketplaces": a conta de cada venda no topo e, embaixo, como a operação funciona. */
export function MarketplacesPage() {
  const { service, ...d } = serviceData('operacao-de-marketplaces');
  return (
    <SalesPage
      {...d}
      brand={service.title}
      headline={['Vendeu bem.', 'Sobrou quanto?']}
      lead="Cuidamos do catálogo, do preço, dos anúncios e do envio da sua loja no Mercado Livre, na Shopee, na Amazon e no Magalu, com a margem de cada produto calculada por canal."
      second={{ label: 'Ver planos', href: '/servicos/#planos' }}
      photo={fotoTopo('lojista-pensa', 'Lojista de avental jeans, pensativa, na frente da própria loja de roupas')}
      demo={<PriceStrip />}
      demoNote="Valores de exemplo. No diagnóstico, a conta é feita com os seus produtos e as tarifas da sua conta."
      faq={[
        {
          q: 'As contas continuam sendo minhas?',
          a: 'Sim. As contas, os dados e o relacionamento com os marketplaces continuam no seu CNPJ. A Kairos entra com acesso de operação.',
        },
        {
          q: 'Em quais marketplaces vocês trabalham?',
          a: 'Mercado Livre, Shopee, Amazon e Magalu. Dá para começar por um só e abrir os outros depois.',
        },
        { q: 'Tem fidelidade?', a: 'Não. O contrato é mensal, com aviso prévio de 30 dias e sem multa.' },
        {
          q: 'O que fica fora do valor da gestão?',
          a: 'A verba dos anúncios pagos, as tarifas dos marketplaces e o frete. Esses valores você paga direto a cada canal.',
        },
      ]}
      offer={{
        title: 'Descubra onde o seu dinheiro some.',
        text: 'No diagnóstico, analisamos até 2 canais e 200 produtos. Em 7 dias úteis, você recebe quanto sobra em cada um e um plano de 90 dias.',
        note: 'A primeira conversa é gratuita.',
        photo: foto('lojista-sorri', 'A mesma lojista, agora sorrindo de braços cruzados na loja'),
      }}
    >
      <Topic id="frentes" title="O que entra na operação">
        <p>
          Operar um marketplace é cuidar de seis frentes ao mesmo tempo. Elas dependem umas das outras: preço certo não ajuda um anúncio que
          ninguém encontra, e campanha boa não salva produto sem estoque. Por isso, cada frente tem um indicador próprio.
        </p>
        <CaseTable
          caption="As seis frentes e o que medimos em cada uma"
          head={['Frente', 'O que fazemos', 'O que medimos']}
          rows={[
            ['Catálogo', 'Título com os termos que o cliente busca, ficha técnica completa, código de barras (EAN), variações agrupadas e fotos no padrão do canal', 'Visitas e conversão por anúncio'],
            ['Preço', 'Conta por produto e por canal, com comissão, frete, imposto, embalagem e anúncio', 'Margem de contribuição'],
            ['Anúncio pago', 'Campanhas dentro do Mercado Livre, da Shopee e da Amazon, com teto de gasto por produto', 'ACOS e TACOS'],
            ['Estoque e envio', 'Full e FBA, ponto de reposição e giro de cada item', 'Dias de cobertura e ruptura'],
            ['Reputação', 'Reclamação, cancelamento e atraso tratados antes de passar do limite do canal', 'Nível da conta e prazo de envio'],
            ['Atendimento', 'Perguntas, pós-venda e mediação', 'Tempo de resposta'],
          ]}
        />
      </Topic>

      <Topic id="preco" title="Como o preço é calculado">
        <p>
          Todo custo cai em um de dois grupos. Há os que são um <b>valor em reais</b> por unidade: produto, embalagem, frete e tarifa fixa.
          E há os que são uma <b>porcentagem do preço</b>: comissão, imposto, anúncio e a margem que você quer. Como as porcentagens
          incidem sobre o preço, e não sobre o custo, elas entram dividindo:
        </p>
        <CaseFormula label="Preço" top="custos em reais" bottom="1 − soma das porcentagens" />
        <p>
          No simulador acima, o produto custa R$ 52 e o frete, R$ 21: são R$ 73. Comissão de 16%, imposto de 6% e anúncio de 8% somam
          30%. Para sobrar uma margem, ela entra na mesma soma.
        </p>
        <CaseTable
          caption="O mesmo produto, em três preços"
          head={['Preço de venda', 'A conta', 'O que sobra']}
          rows={[
            ['R$ 104,29', '73 ÷ (1 − 0,30)', 'Zero. É o preço de equilíbrio: abaixo dele, cada venda dá prejuízo'],
            ['R$ 121,67', '73 ÷ (1 − 0,40)', 'R$ 12,17, ou 10% do preço'],
            ['R$ 132,73', '73 ÷ (1 − 0,45)', 'R$ 19,91, ou 15% do preço'],
          ]}
          note="Porcentagens de exemplo. A comissão muda com o canal, a categoria e o tipo de anúncio."
        />
      </Topic>

      <Topic id="ads" title="Até onde vai o anúncio pago">
        <p>
          O anúncio dentro do marketplace é medido por dois números. O <b>ACOS</b> compara o gasto com as vendas que vieram do anúncio. O{' '}
          <b>TACOS</b> compara o mesmo gasto com todas as vendas da loja, e mostra se ela está ficando dependente de mídia.
        </p>
        <CaseFormula label="ACOS" top="gasto em anúncio" bottom="vendas do anúncio" />
        <p>
          O teto de cada campanha sai da margem. No produto vendido a R$ 121,67, sobram 18% do preço antes do anúncio. Com ACOS de 18%, a
          venda empata; acima disso, a campanha vende e dá prejuízo. Cada produto tem o próprio teto, e é ele que decide se a campanha
          aumenta, diminui ou para.
        </p>
      </Topic>

      <Topic id="estoque" title="Quando repor o estoque">
        <p>
          No <b>Full</b>, do Mercado Livre, e no <b>FBA</b>, da Amazon, o produto fica no galpão do canal, que separa, embala e entrega. O
          prazo cai e o anúncio ganha espaço na busca. Em troca, estoque parado gera custo, e estoque zerado derruba a posição do anúncio.
        </p>
        <CaseFormula label="Ponto de reposição" top="venda média por dia × dias até chegar + estoque de segurança" />
        <p>
          Um item que vende 4 peças por dia, com 10 dias de prazo e 12 peças de segurança, precisa ser reposto quando restam 52. A conta é
          refeita quando o ritmo de venda muda, e antes de datas como a Black Friday.
        </p>
      </Topic>

      <Topic id="integracao" title="O caminho de um pedido">
        <p>
          Quando há mais de um canal, os pedidos precisam passar por um sistema central, o <b>ERP</b>. É ele que emite a nota e mantém o
          estoque igual em todos os canais, para a loja não vender duas vezes a mesma peça.
        </p>
        <CaseFlow
          items={[
            ['Pedido', 'Entra pelo canal e cai no ERP'],
            ['Nota fiscal', 'É emitida e enviada ao canal'],
            ['Etiqueta', 'Sai pronta para impressão'],
            ['Estoque', 'Baixa em todos os canais'],
            ['Envio', 'Segue dentro do prazo'],
          ]}
        />
      </Topic>

      <Topic id="etapas" title="Como o trabalho começa">
        <CaseTable
          caption="Do primeiro acesso ao relatório do mês"
          head={['Etapa', 'O que fazemos', 'O que você recebe']}
          rows={[
            ['Diagnóstico', 'Levantamos anúncios, preços, campanhas, estoque e reputação de até 2 canais e 200 produtos', 'Margem por produto e por canal, em 7 dias úteis'],
            ['Plano de 90 dias', 'Colocamos as correções em ordem de impacto na receita e na margem', 'Lista de ações, metas e responsáveis'],
            ['Rotina', 'Cuidamos de anúncio, preço, campanha, reposição e atendimento', 'Operação em dia e aviso do que saiu do esperado'],
            ['Relatório do mês', 'Comparamos os indicadores com a meta', 'Quanto vendeu, quanto sobrou e o que muda no mês seguinte'],
          ]}
        />
      </Topic>

      <section className="proof" aria-labelledby="proof-title">
        <div className="container">
          <h2 id="proof-title" className="story-title reveal">
            Já fizemos isso com lojas de verdade.
          </h2>
          <div className="proof-grid">
            {RESULTADOS.map((r) => (
              <a key={r.slug} className="proof-card proof-card--photo reveal" href={caseUrl(r.slug)}>
                <img src={r.foto.src} alt="" width={1200} height={900} loading="lazy" decoding="async" />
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
        </div>
      </section>
    </SalesPage>
  );
}
