// Textos do blog. Para publicar um novo, acrescente um item no começo da lista: a página, o menu do
// blog, o sitemap e o llms.txt se atualizam sozinhos no build.
//
// Corpo: 'texto' é parágrafo, { h } é título, { list } é lista e { note } é um quadro de destaque.
// Links no meio do texto: [palavra](/endereco/).
//
// Tarifas e regras de marketplace mudam: prefira ensinar a conta e apontar para a tabela oficial.
import { asset } from './content';

export type PostBlock = string | { h: string } | { list: string[] } | { note: string };
export type Post = {
  slug: string;
  title: string;
  /** Resumo do card e descrição que aparece no Google. */
  description: string;
  topic: 'Marketplaces' | 'Tráfego pago' | 'SEO' | 'Sistemas';
  /** AAAA-MM-DD */
  date: string;
  image: { src: string; alt: string };
  /** A resposta curta, antes do texto. */
  short: string;
  body: PostBlock[];
  /** Serviço ligado ao assunto. */
  service: { slug: string; label: string };
};

export const posts: Post[] = [
  {
    slug: 'como-calcular-preco-de-venda-em-marketplace',
    title: 'Como calcular o preço de venda no Mercado Livre e na Shopee',
    description: 'A conta certa para vender em marketplace sem prejuízo, com um exemplo completo e o erro que mais faz loja perder dinheiro.',
    topic: 'Marketplaces',
    date: '2026-12-29',
    image: { src: asset('/img/pessoas/calculadora.webp'), alt: 'Pessoa faz contas ao lado do notebook' },
    short:
      'Some os custos em reais (produto, frete e embalagem) e divida por 1 menos a soma das porcentagens (comissão, imposto, anúncios e lucro). Somar as porcentagens em cima do custo dá um preço baixo demais.',
    body: [
      { h: 'Separe o que é valor do que é porcentagem' },
      'Todo custo de uma venda cai em um de dois grupos. Misturar os dois é o que estraga a conta.',
      {
        list: [
          'Em reais, por unidade: o produto, a embalagem, o frete que você paga e as tarifas fixas do canal.',
          'Em porcentagem do preço: a comissão do marketplace, o imposto, a verba de anúncios e o lucro que você quer.',
        ],
      },
      { h: 'A conta' },
      { note: 'Preço = custos em reais ÷ (1 − soma das porcentagens)' },
      'Um exemplo: o produto custa R$ 40 e o frete com embalagem, R$ 12. São R$ 52. Nas porcentagens, 12% de comissão, 6% de imposto, 5% de anúncios e 15% de lucro. São 38%, ou 0,38.',
      'Então: 52 ÷ (1 − 0,38) = 52 ÷ 0,62 = R$ 83,87. Desse preço, sobram R$ 12,58 de lucro.',
      { h: 'O erro mais comum' },
      'Muita gente pega os R$ 52 e soma 38%. Dá R$ 71,76, e parece certo. Só que a comissão, o imposto e os anúncios são cobrados sobre o preço de venda, não sobre o custo. Com esse preço, o lucro cai de R$ 12,58 para R$ 3,26. Uma devolução já come o ganho de várias vendas.',
      { h: 'Faça uma conta para cada canal' },
      'A comissão muda de um marketplace para outro, e dentro do mesmo canal muda com a categoria e o tipo de anúncio. O frete muda com o peso e o tamanho da caixa. Por isso o mesmo produto pode dar lucro em um canal e prejuízo em outro.',
      'As porcentagens deste texto são só um exemplo. As tarifas mudam com frequência: confira sempre o simulador de custos na sua conta de vendedor antes de fechar o preço.',
      { h: 'Antes de baixar o preço para competir' },
      {
        list: [
          'Refaça a conta com o preço novo e veja quanto sobra em reais, não só em porcentagem.',
          'Veja se dá para reduzir a embalagem: menos volume costuma baixar o frete.',
          'Teste um kit. Duas unidades em um pedido dividem o mesmo frete.',
          'Se não sobra nada, talvez esse produto não deva estar nesse canal.',
        ],
      },
      'Quer testar com os seus números? Use a [calculadora de margem](/servicos/#calculadora) do nosso site.',
    ],
    service: { slug: 'operacao-de-marketplaces', label: 'Cuidamos do preço, dos anúncios e do estoque da sua loja' },
  },
  {
    slug: 'mercado-livre-full-vale-a-pena',
    title: 'Mercado Livre Full: como funciona e quando vale a pena',
    description: 'O que é o Full, o que ele cobra, quais produtos combinam com ele e o que olhar antes de mandar o seu estoque.',
    topic: 'Marketplaces',
    date: '2026-12-29',
    image: { src: asset('/img/pessoas/galpao.webp'), alt: 'Caixas nas prateleiras de um galpão' },
    short:
      'No Full, o seu estoque fica no galpão do Mercado Livre, que separa, embala e entrega. Vale a pena para produto que gira rápido. Para produto parado, o custo de armazenagem come a margem.',
    body: [
      { h: 'Como funciona' },
      'Você envia um lote para o centro de distribuição do Mercado Livre. Quando alguém compra, o pedido sai de lá, sem passar pela sua mão. O anúncio ganha o selo Full, e a entrega costuma ser mais rápida.',
      { h: 'O que muda para melhor' },
      {
        list: [
          'Entrega mais rápida, que pesa na decisão de quem compara dois anúncios.',
          'Menos trabalho por dia: você deixa de embalar pedido por pedido.',
          'Pedido que sai também no fim de semana, sem depender da sua equipe.',
        ],
      },
      { h: 'O que custa' },
      'Além da comissão e do envio, entra a armazenagem, que depende do espaço ocupado e do tempo parado. Quanto mais tempo o produto fica no galpão, mais caro ele fica. Retirar o estoque também tem custo.',
      'Os valores mudam. Antes de enviar, consulte a tabela atual na sua conta de vendedor.',
      { h: 'Bons candidatos' },
      {
        list: [
          'Produto pequeno, leve e que vende toda semana.',
          'Item com margem suficiente para pagar a armazenagem.',
          'Anúncio que já vende bem e perde para concorrentes com entrega mais rápida.',
        ],
      },
      { h: 'Melhor esperar' },
      {
        list: [
          'Produto novo, que você ainda não sabe se vende.',
          'Peça grande e barata, em que o espaço custa mais do que ela rende.',
          'Item de época, que pode encalhar quando a data passar.',
        ],
      },
      { h: 'Como começar sem risco' },
      'Escolha de três a cinco produtos que já giram. Envie o que você vende em cerca de 30 dias, acompanhe o giro toda semana e reponha antes de acabar. Se um item parou, baixe o preço ou retire antes que a armazenagem cresça.',
      'O acesso ao Full depende da sua conta: reputação, tipo de produto e regras da categoria entram na análise. O próprio painel do vendedor mostra se ele está liberado para você.',
    ],
    service: { slug: 'operacao-de-marketplaces', label: 'Planejamos a reposição e o envio para o Full' },
  },
  {
    slug: 'quanto-investir-em-trafego-pago',
    title: 'Quanto investir em tráfego pago para começar',
    description: 'Não existe um valor mágico. Existe uma conta simples, que parte do seu lucro por venda e diz até quanto você pode pagar por cliente.',
    topic: 'Tráfego pago',
    date: '2026-12-29',
    image: { src: asset('/img/pessoas/relatorio.webp'), alt: 'Reunião com gráficos impressos sobre a mesa' },
    short:
      'Comece pelo lucro de uma venda: ele é o máximo que você pode gastar para conseguir um cliente. Depois, separe verba para testar com cerca de 20 a 30 vendas ou contatos antes de decidir se funciona.',
    body: [
      { h: 'Descubra o seu limite por cliente' },
      'Se você vende por R$ 200 e sobram R$ 60 depois de todos os custos, R$ 60 é o teto. Gastou mais do que isso em anúncio para fazer uma venda, você pagou para vender.',
      'Se o cliente costuma voltar, dá para pagar mais na primeira compra. Só use esse argumento se você tiver o número de quantos voltam de verdade.',
      { h: 'Do clique até a venda' },
      'Imagine que cada clique custe R$ 1,50 e que 2 em cada 100 visitantes comprem. Para uma venda, são 50 cliques, ou R$ 75. Com teto de R$ 60, essa campanha dá prejuízo, mesmo com clique barato.',
      'Há dois jeitos de resolver: pagar menos por clique ou fazer mais gente comprar. Se a página passa de 2 para 3 compras a cada 100 visitas, o custo cai para R$ 50 e a mesma campanha passa a dar lucro. Por isso arrumar a página costuma render mais do que aumentar a verba.',
      { h: 'Quanto separar para o teste' },
      'Multiplique o custo que você espera por venda ou contato por 20 a 30. Com menos do que isso, um dia bom ou ruim muda tudo, e a decisão vira sorte.',
      { note: 'Verba de teste = custo esperado por contato × 20 a 30 contatos' },
      { h: 'Google ou Instagram?' },
      {
        list: [
          'Google: para quem já procura o que você vende. Bom para serviço urgente, peça técnica e busca por região.',
          'Instagram e Facebook: para quem ainda não procurava. Bom para produto que se vende pela imagem e para lançamento.',
        ],
      },
      'Com pouca verba, escolha um. Dividir um valor pequeno em dois lugares só atrasa a resposta.',
      { h: 'Antes de colocar o primeiro real' },
      {
        list: [
          'A medição está instalada? Sem ela, você vê cliques, mas não sabe o que vendeu.',
          'A página abre rápido no celular e deixa claro como comprar ou chamar?',
          'Alguém responde o WhatsApp no mesmo dia? Contato que espera esfria.',
        ],
      },
      'A verba dos anúncios é paga direto ao Google ou à Meta, e é separada do valor de quem cuida das campanhas.',
    ],
    service: { slug: 'trafego-pago', label: 'Criamos e acompanhamos os seus anúncios' },
  },
  {
    slug: 'como-aparecer-no-google',
    title: 'Como fazer a sua empresa aparecer no Google',
    description: 'O passo a passo para uma empresa pequena ser encontrada no Google, o que dá para fazer sozinho e quanto tempo leva.',
    topic: 'SEO',
    date: '2026-12-29',
    image: { src: asset('/img/pessoas/cliente-achou.webp'), alt: 'Mulher sorri ao olhar para o celular, na mesa de casa' },
    short:
      'Crie o Perfil da Empresa no Google, tenha uma página para cada serviço, com o nome que o cliente usa, e um site que abre rápido no celular. O resultado pode levar de algumas semanas a vários meses.',
    body: [
      { h: 'Comece pelo Perfil da Empresa' },
      'É aquele quadro com endereço, telefone, fotos e avaliações. É gratuito e é o caminho mais curto para quem atende em uma cidade ou região. Preencha tudo, coloque fotos reais e peça avaliação a clientes de verdade.',
      { h: 'Use as palavras do seu cliente' },
      'A empresa escreve “soluções térmicas integradas”. O cliente digita “resistência para estufa”. Se a sua página não tem as palavras dele, o Google não tem por que mostrá-la.',
      'Para descobrir, comece a digitar o seu serviço no Google e veja as sugestões. E anote como os clientes perguntam no WhatsApp: é a melhor pesquisa que existe.',
      { h: 'Uma página para cada serviço' },
      'Uma página que fala de tudo não responde bem a nada. Se você faz instalação, manutenção e venda de peças, são três páginas, cada uma com o que faz, para quem, como funciona e como contratar.',
      { h: 'O básico técnico' },
      {
        list: [
          'Título e descrição próprios em cada página. É o que aparece no resultado da busca.',
          'Site que abre rápido no celular.',
          'Search Console instalado: é a ferramenta gratuita do Google que mostra por quais buscas você aparece.',
          'Nada de copiar texto do fornecedor ou do concorrente.',
        ],
      },
      { h: 'Quanto tempo leva' },
      'O próprio Google diz, no [guia oficial de SEO](https://developers.google.com/search/docs/fundamentals/seo-starter-guide), que uma mudança pode fazer efeito em horas ou em vários meses. Assunto com muita concorrência demora mais.',
      { note: 'Desconfie de quem promete o primeiro lugar. Ninguém controla o resultado do Google.' },
      { h: 'SEO ou anúncio?' },
      'O anúncio traz visita no mesmo dia e para quando a verba acaba. O SEO demora e continua trazendo gente depois. Quem precisa vender agora começa pelos anúncios e faz o SEO ao mesmo tempo. Veja também [quanto investir em tráfego pago](/blog/quanto-investir-em-trafego-pago/).',
    ],
    service: { slug: 'seo', label: 'Preparamos o seu site para ser encontrado' },
  },
  {
    slug: 'planilha-ou-crm',
    title: 'Planilha ou CRM: quando está na hora de trocar',
    description: 'Cinco sinais de que a planilha de clientes já não dá conta, e quando ainda vale a pena continuar com ela.',
    topic: 'Sistemas',
    date: '2026-12-29',
    image: { src: asset('/img/pessoas/anota-tudo.webp'), alt: 'Mulher pensativa diante do notebook, anotando em um caderno' },
    short:
      'Se uma pessoa cuida de poucos clientes, a planilha resolve. A hora de trocar chega quando mais de uma pessoa vende, quando o retorno é esquecido ou quando ninguém sabe quem parou de comprar.',
    body: [
      { h: 'Cinco sinais' },
      {
        list: [
          'Dois vendedores já ligaram para o mesmo cliente sem saber.',
          'O histórico do cliente está na cabeça ou no WhatsApp de uma pessoa só.',
          'Um orçamento foi enviado, e ninguém voltou a falar com o cliente.',
          'Para saber como está o mês, alguém passa uma tarde juntando arquivos.',
          'Você só percebe que um cliente parou de comprar meses depois.',
        ],
      },
      'Um sinal sozinho dá para resolver com organização. Três ou mais já custam venda.',
      { h: 'O que um CRM faz de diferente' },
      'Um CRM é o lugar em que ficam os clientes, as conversas e as vendas em andamento. A planilha guarda; o CRM avisa: quem precisa de retorno hoje, qual proposta está parada, quem sumiu.',
      { h: 'Quando a planilha ainda basta' },
      'Se você vende sozinho, tem poucas dezenas de clientes e responde todos no dia, fique com ela. Um sistema que ninguém preenche é pior do que uma planilha em dia.',
      { h: 'Como trocar sem parar a equipe' },
      {
        list: [
          'Limpe a planilha antes: tire repetidos e complete os telefones.',
          'Comece por uma coisa só, como os retornos do dia.',
          'Ouça quem vende. Se o sistema dá mais trabalho, ele não vai ser usado.',
          'Combine uma data em que a planilha deixa de valer.',
        ],
      },
      'Quer ver como é? A demonstração do [Kairos CRM](/trabalhos/kairos-crm/) abre no navegador, com dados fictícios e sem cadastro.',
    ],
    service: { slug: 'sistemas-crm-e-automacao', label: 'Criamos o sistema do jeito que a sua equipe trabalha' },
  },
];

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  return `${d} de ${meses[m - 1]} de ${y}`;
};

/** Minutos de leitura, a 200 palavras por minuto. */
export const readingTime = (p: Post) => {
  const text = p.body.map((b) => (typeof b === 'string' ? b : 'list' in b ? b.list.join(' ') : 'h' in b ? b.h : b.note)).join(' ');
  return Math.max(1, Math.round(`${p.short} ${text}`.split(/\s+/).length / 200));
};
