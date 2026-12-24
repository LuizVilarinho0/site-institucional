// Todo o texto do site fica aqui. Edite este arquivo para mudar conteúdo sem mexer nos componentes.

/** Caminho de um arquivo de public/, respeitando o endereço base do site (ex.: GitHub Pages em /site-institucional/). */
// O `?.` deixa este arquivo ser lido também no build (vite.config), onde import.meta.env não existe.
export const asset = (path: string) => (import.meta.env?.BASE_URL ?? '/') + path.replace(/^\//, '');

/* ------------------------------------------------------------------ */
/* Empresa e contato                                                   */
/* ------------------------------------------------------------------ */

export const company = {
  name: 'Kairos',
  // Kairós (grego): o momento oportuno, o instante certo de agir.
  tagline: 'Operação de e-commerce e engenharia de software',
  founder: 'Luiz Vilarinho',
  city: 'Ribeirão Preto · SP',
  coverage: 'Atendimento remoto para todo o Brasil',
  email: 'luizvilarinho948@gmail.com',
  // Preencha quando o CNPJ estiver ativo. Vazio = não aparece no rodapé.
  cnpj: '',
  social: {
    linkedin: 'https://www.linkedin.com/in/luiz-vilarinho-b0b5272b6/',
    github: 'https://github.com/LuizVilarinho0',
    instagram: 'https://www.instagram.com/luizvilarinhoo/',
  },
};

export const WHATSAPP_NUMBER = '5516994157389';
export const WHATSAPP_DISPLAY = '+55 16 99415-7389';

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const messages = {
  geral: 'Olá! Vim pelo site da Kairos e gostaria de conversar.',
  diagnostico: 'Olá! Quero agendar um diagnóstico da minha operação de e-commerce.',
  calculadora: 'Olá! Usei a calculadora do site e quero analisar a margem real do meu catálogo por canal.',
  tecnologia: 'Olá! Tenho um projeto de site, sistema ou automação e gostaria de um orçamento.',
};

export const nav = [
  { href: '/#servicos', label: 'Serviços' },
  { href: '/#cases', label: 'Cases' },
  { href: '/#planos', label: 'Planos' },
  { href: '/#metodo', label: 'Método' },
  { href: '/#sobre', label: 'Sobre' },
];

/* ------------------------------------------------------------------ */
/* Hero e introdução                                                   */
/* ------------------------------------------------------------------ */

export const hero = {
  eyebrow: 'E-commerce · Desenvolvimento',
  // Última linha em destaque (pêssego).
  title: ['E-commerce e software', 'no momento certo.'],
  lead: 'A Kairos gere marketplaces e desenvolve sites, sistemas e automações para empresas que querem crescer com margem, do catálogo ao CRM.',
  // Foto CC0 (Thomas Elliott, Wikimedia Commons). Decorativa: o texto do hero já diz tudo.
  image: {
    src: asset('/img/photos/hero-noite.webp'),
    srcSmall: asset('/img/photos/hero-noite-1280.webp'),
    srcMobile: asset('/img/photos/hero-noite-mobile.webp'),
  },
  // Números do rodapé do hero (mesmos dados das métricas, em versão curta).
  stats: [
    { value: 'R$ 2M+', label: 'Faturados no 1º ano' },
    { value: '< 90 dias', label: 'Até o Full liberado' },
    { value: '3+ anos', label: 'Operando marketplaces' },
  ],
  // Logos oficiais (Wikimedia Commons e Simple Icons), usadas só para indicar os canais em que operamos.
  channelLogos: [
    { name: 'Mercado Livre', src: asset('/img/marcas/mercado-livre.svg'), key: 'ml' },
    { name: 'Shopee', src: asset('/img/marcas/shopee.svg'), key: 'shopee' },
    { name: 'Amazon', src: asset('/img/marcas/amazon.svg'), key: 'amazon' },
    { name: 'Magalu', src: asset('/img/marcas/magalu.svg'), key: 'magalu' },
  ],
};

export const intro = {
  // Primeira linha em tom escuro, segunda em tom suave (estilo dois tons).
  // ‑ = hífen que não quebra linha.
  title: ['Marketplaces geridos por margem.', 'Software construído para a operação.'],
  text:
    'Catálogo, precificação, Ads e logística sob o mesmo contrato dos sites, CRMs e automações que sustentam o crescimento. Cada decisão parte da margem de contribuição por SKU e por canal.',
  since: 'DESDE 2023',
};

export const metrics = [
  { value: 'R$ 2M+', label: 'faturados no 1º ano de operação reativada', source: 'Varejo multicanal' },
  { value: '< 90 dias', label: 'da abertura da loja à liberação do Full', source: 'Loja própria' },
  { value: '3+ anos', label: 'operando marketplaces no dia a dia', source: 'ML · Shopee · Amazon · Magalu' },
  { value: '2 frentes', label: 'e-commerce e desenvolvimento sob a mesma gestão', source: 'E-commerce + Desenvolvimento' },
];

/**
 * Letreiro de plataformas e tecnologias (logos em preto e branco).
 * `wordmark: true` = a logo já traz o nome escrito; nas demais (só símbolo) o nome aparece ao lado.
 * Origem: Simple Icons (CC0), Wikimedia Commons e o site oficial do Bling. Uso apenas indicativo.
 */
export const brandLogos: { name: string; src: string; wordmark?: boolean }[] = [
  { name: 'Mercado Livre', src: asset('/img/marcas/mercado-livre.svg'), wordmark: true },
  { name: 'Shopee', src: asset('/img/marcas/letreiro/shopee.svg') },
  { name: 'Amazon', src: asset('/img/marcas/letreiro/amazon.svg') },
  { name: 'Magalu', src: asset('/img/marcas/magalu.svg'), wordmark: true },
  { name: 'Americanas', src: asset('/img/marcas/letreiro/americanas.svg'), wordmark: true },
  { name: 'Bling', src: asset('/img/marcas/letreiro/bling.svg'), wordmark: true },
  { name: 'Meta Ads', src: asset('/img/marcas/letreiro/meta.svg') },
  { name: 'Google Ads', src: asset('/img/marcas/letreiro/googleads.svg') },
  { name: 'React', src: asset('/img/marcas/letreiro/react.svg') },
  { name: 'TypeScript', src: asset('/img/marcas/letreiro/typescript.svg') },
  { name: 'Python', src: asset('/img/marcas/letreiro/python.svg') },
  { name: 'PostgreSQL', src: asset('/img/marcas/letreiro/postgresql.svg') },
];

/* ------------------------------------------------------------------ */
/* Clientes (lista em linhas; o clique abre o case correspondente)     */
/* ------------------------------------------------------------------ */

export const clientsIntro =
  'Segmentos atendidos: operações de marketplace, sites e sistemas para indústria, varejo e marcas.';

export const clients = [
  { name: 'Indústria', tags: 'Kairos CRM · Site institucional · E-commerce', slug: 'kairos-crm' },
  { name: 'Varejo multicanal', tags: 'Reativação de marketplaces', slug: 'reativacao-de-marketplaces' },
  { name: 'Loja online', tags: 'Operação do zero ao Full', slug: 'loja-do-zero-ao-full' },
  { name: 'Agência', tags: 'Mídia paga · Meta e Google Ads', slug: 'midia-paga-para-agencia' },
];

/* ------------------------------------------------------------------ */
/* Serviços (colunas 001, 002, 003)                                    */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  unit: 'E-commerce' | 'Desenvolvimento';
  title: string;
  text: string;
  items: string[];
  image: { src: string; alt: string };
  cta: string;
  message: string;
  /** Página do serviço */
  overview: string[];
  forWho: string[];
  steps: { title: string; text: string }[];
  related: string[];
};

export const servicesIntro = {
  title: ['Duas unidades.', 'Uma operação.'],
  text: 'Quem opera sua loja é quem escreve o código que a acelera. Contrate as frentes separadamente ou em conjunto.',
};

export const services: Service[] = [
  {
    unit: 'E-commerce',
    slug: 'operacao-de-marketplaces',
    title: 'Operação de marketplaces',
    text: 'Assumimos a rotina dos seus canais com processos documentados, metas mensais e reporte de indicadores. As contas continuam no seu CNPJ.',
    items: [
      'Cadastro e otimização de anúncios: título, ficha técnica, variações e atributos',
      'Precificação por margem de contribuição: comissão, tarifa, frete, imposto e Ads',
      'Mercado Ads, Shopee Ads e Amazon Ads com metas de ACOS e TACOS',
      'Full, FBA, Mercado Envios Flex e planejamento de reposição',
      'Reputação, prazos, reclamações e mediações',
      'Curva ABC, giro e ruptura; integração com Bling e NF-e',
    ],
    image: { src: asset('/img/photos/servico-commerce.webp'), alt: 'Carrinho de compras com caixas sobre um notebook aberto em uma loja online' },
    cta: 'Agendar diagnóstico',
    message: messages.diagnostico,
    overview: [
      'A Kairos assume a rotina diária dos seus canais: catálogo, preço, campanhas, logística e atendimento. As contas, os dados e o relacionamento com os marketplaces continuam no seu CNPJ.',
      'Toda decisão parte da margem de contribuição por SKU e por canal. Vender mais só vale a pena quando cada pedido deixa dinheiro no caixa.',
    ],
    forWho: [
      'Indústrias e distribuidores que querem vender direto ao consumidor',
      'Lojas que já vendem, mas não sabem quanto sobra por pedido',
      'Operações paradas ou com reputação baixa que precisam ser reativadas',
      'Marcas que querem entrar no Full e no FBA com estoque planejado',
    ],
    steps: [
      { title: 'Diagnóstico', text: 'Acesso às contas e ao ERP, margem por SKU e canal, análise de anúncios, Ads e reputação.' },
      { title: 'Plano de 90 dias', text: 'Ações priorizadas por impacto em receita e margem, com metas mensuráveis.' },
      { title: 'Execução diária', text: 'Catálogo, preço, campanhas, reposição e atendimento tocados pelo time da Kairos.' },
      { title: 'Reporte e revisão', text: 'Indicadores todo mês, comparação com as metas e ajuste do plano.' },
    ],
    related: ['reativacao-de-marketplaces', 'loja-do-zero-ao-full', 'midia-paga-para-agencia'],
  },
  {
    unit: 'Desenvolvimento',
    slug: 'sites-e-landing-pages',
    title: 'Sites e landing pages',
    text: 'Sites institucionais e páginas de conversão com design sob medida, carregamento rápido e mensuração desde o primeiro dia.',
    items: [
      'React, TypeScript e Vite, com código no seu repositório',
      'HTML pré-renderizado, dados estruturados e Open Graph',
      'Core Web Vitals no verde e Lighthouse 90+',
      'GA4, Search Console e pixel configurados',
      'Integrações: WhatsApp, Google Agenda e formulários SMTP',
    ],
    image: { src: asset('/img/photos/servico-web.webp'), alt: 'Pessoa trabalhando em um notebook' },
    cta: 'Orçar um site',
    message: messages.tecnologia,
    overview: [
      'Sites institucionais, páginas de produto e landing pages feitos sob medida, sem tema pronto. O código fica no seu repositório e o domínio no seu nome.',
      'Cada página é pensada para quem chega pelo Google e para quem precisa entrar em contato: carregamento rápido, conteúdo indexável e medição de contatos desde o primeiro dia.',
    ],
    forWho: [
      'Indústrias e prestadores de serviço com portfólio técnico para apresentar',
      'Marcas pessoais e profissionais que vendem pela agenda',
      'Campanhas que precisam de uma página de conversão rápida',
      'Empresas com site antigo, lento ou difícil de atualizar',
    ],
    steps: [
      { title: 'Briefing', text: 'Objetivo do site, público, conteúdo disponível e referências visuais.' },
      { title: 'Estrutura e design', text: 'Mapa de páginas, textos e layout aprovados antes do código.' },
      { title: 'Desenvolvimento', text: 'React, TypeScript e Vite, com SEO técnico, GA4 e integrações.' },
      { title: 'Publicação', text: 'Domínio, hospedagem, Search Console e orientação para atualizar o conteúdo.' },
    ],
    related: ['site-institucional-industrial'],
  },
  {
    unit: 'Desenvolvimento',
    slug: 'sistemas-crm-e-automacao',
    title: 'Sistemas, CRM e automação',
    text: 'Ferramentas internas que tiram a operação da planilha: cadastro, funil, orçamentos, relatórios e rotinas automáticas.',
    items: [
      'CRMs e sistemas internos com perfis de acesso e trilha de auditoria',
      'PostgreSQL ou MySQL, backups e dashboards gerenciais',
      'Integrações via API com Mercado Livre, Shopee, Amazon e Google',
      'Rotinas em Python para preço, alertas de estoque e relatórios',
      'Visão computacional aplicada (OpenCV, YOLO)',
    ],
    image: { src: asset('/img/photos/servico-sistemas.webp'), alt: 'Notebook exibindo um painel de indicadores' },
    cta: 'Orçar um sistema',
    message: messages.tecnologia,
    overview: [
      'Sistemas internos que tiram a operação da planilha: cadastro de clientes, funil de vendas, orçamentos, relatórios e rotinas que rodam sozinhas.',
      'Cada sistema nasce do processo real da empresa, com perfis de acesso, trilha de auditoria e banco de dados próprio.',
    ],
    forWho: [
      'Times comerciais que controlam clientes e oportunidades em planilhas',
      'Operações com tarefas repetitivas de preço, estoque ou relatório',
      'Empresas que precisam integrar ERP, marketplaces e ferramentas do Google',
      'Projetos que pedem visão computacional ou automação em Python',
    ],
    steps: [
      { title: 'Levantamento', text: 'Conversas com quem usa, mapa do processo atual e dos dados existentes.' },
      { title: 'Arquitetura', text: 'Telas, perfis de acesso, banco de dados e integrações definidos e aprovados.' },
      { title: 'Entregas por etapa', text: 'Módulos publicados em ciclos curtos e testados com o time.' },
      { title: 'Implantação e suporte', text: 'Migração de dados, treinamento, backups e evolução contínua.' },
    ],
    related: ['kairos-crm', 'kairos-awh', 'embarque-por-reconhecimento-facial', 'monitoramento-com-alerta', 'organizador-de-arquivos'],
  },
];

/* ------------------------------------------------------------------ */
/* Cases                                                               */
/* ------------------------------------------------------------------ */

export type CoverMock = 'crm' | 'site' | 'hub' | 'funnel' | 'vision' | 'alert' | 'terminal' | 'ads';

export type Case = {
  slug: string;
  unit: 'commerce' | 'tech';
  client: string;
  title: string;
  period: string;
  role: string;
  summary: string;
  /** Página do trabalho: o problema e como foi resolvido. */
  challenge: string;
  approach: string;
  delivered: string[];
  stack: string[];
  metric?: { value: string; label: string };
  /** Link externo; `note` aparece embaixo do botão no topo da página. */
  link?: { href: string; label: string; note?: string };
  // real: true = print do próprio projeto (as demais são fotos de banco com licença CC0).
  cover: { kind: 'image'; src: string; alt: string; real?: boolean } | { kind: 'mock'; mock: CoverMock };
  featured?: boolean;
  /** Produto próprio: a página ganha o tour pelas telas, o claro/escuro, o celular e os módulos. */
  product?: Product;
};

/** Print de tela: src (2000 px) e srcSmall (1000 px), ambos 16:10. */
export type Shot = { src: string; srcSmall: string; alt: string };

/** Print do celular (390 × 844 em 2x) e o tema em que foi tirado. */
export type PhoneShot = {
  src: string;
  alt: string;
  theme: 'light' | 'dark';
  /** Cor do topo do print: preenche a barra de status do iPhone. */
  bar: string;
  /** Altura do print (780 px de largura). Padrão: 1688. */
  height?: number;
  time?: string;
};

/** Texto de um bloco "texto + imagem" da página do produto. */
export type SplitCopy = { kicker: string; strong: string; soft: string; text: string };

export type Product = {
  name: string;
  /** Demonstração pública, sem cadastro. Sem ela, o fim da página oferece só a conversa pelo WhatsApp. */
  demoUrl?: string;
  tagline: string;
  numbers: { value: string; label: string }[];
  tour: { kicker: string; title: string; text: string; points: string[]; shot: Shot }[];
  themes: { light: Shot; dark: Shot };
  phones: PhoneShot[];
  modules: { group: string; items: { title: string; text: string }[] }[];
  /** Planos com preço (opcional): aparecem depois dos módulos. */
  plans?: { name: string; price: string; period: string; yearly?: string; text: string; items: string[]; featured?: boolean; badge?: string }[];
  /** Condições que valem para todos os planos (opcional): aparecem abaixo dos cartões. */
  plansNote?: string;
  /** Perguntas frequentes do produto (opcional). */
  faq?: { q: string; a: string }[];
  /** Janela da ferramenta na página inicial: o que ela resolve, sem ficha técnica. */
  teaser: { title: string; text: string; points: { title: string; text: string }[]; price?: string };
  /** Página de venda (opcional): troca o topo de "trabalho entregue" por promessa, cena animada e benefícios. */
  sales?: {
    /** Uma linha por item. */
    headline: string[];
    lead: string;
    price: string;
    /** Tela aberta no MacBook do topo. Sem ela, vale a primeira do passeio. */
    shot?: Shot;
    /** Avisos que chegam no iPhone do topo, do mais novo para o mais antigo. */
    repliesLabel: string;
    repliesApp: 'whatsapp' | 'kairos';
    /** Papel de parede do iPhone do topo. */
    wallpaper: string;
    replies: { from: string; when: string; text: string }[];
    outcomes: { title: string; text: string }[];
  };
  /** Textos que mudam de um produto para outro. Sem eles, valem os do Kairos CRM. */
  copy?: { themes?: SplitCopy; phones?: SplitCopy; cta?: string; note?: string };
  /** Fechamento de quem não publica preço: testar agora ou pedir uma proposta. */
  offer?: { title: string; text: string; note: string; message: string };
};

const crmShot = (name: string, alt: string): Shot => ({
  src: asset(`/img/crm/${name}.webp`),
  srcSmall: asset(`/img/crm/${name}-1000.webp`),
  alt,
});

/** Aparecem na página do produto e na janela da página inicial. */
const CRM_BENEFICIOS = [
  {
    title: 'Quem esfriou aparece',
    text: 'Passou de 60 dias sem comprar, o cliente ganha pontos e sobe na lista de quem ligar.',
  },
  {
    title: 'A ficha conta a história',
    text: 'Compras, orçamentos em aberto, contatos e anotações na mesma tela, antes da ligação.',
  },
  {
    title: 'Nada digitado duas vezes',
    text: 'Clientes, vendas e notas entram sozinhos, direto do seu ERP.',
  },
  {
    title: 'O mês à vista',
    text: 'Quanto falta vender por dia útil para bater a meta, por vendedor e para a equipe.',
  },
];

/* Prints do Kairos CRM em modo demonstração: nomes de empresas prospectadas e telefones são fictícios. */
export const kairosCrm: Product = {
  name: 'Kairos CRM',
  demoUrl: 'https://kairos-gpsn.onrender.com/',
  tagline: 'O CRM da Kairos para indústrias e distribuidores que vendem para outras empresas.',
  teaser: {
    title: 'Saiba quem parou de comprar antes do seu concorrente.',
    text: 'O Kairos CRM lê as vendas do seu ERP, dá uma nota para cada cliente e mostra à equipe quem ligar primeiro.',
    points: CRM_BENEFICIOS,
    price: 'Teste sem cadastro: 10 minutos com dados fictícios.',
  },
  sales: {
    headline: ['Saiba quem parou', 'de comprar antes do', 'seu concorrente.'],
    lead: 'O Kairos CRM lê as vendas do seu ERP, dá uma nota para cada cliente e mostra à equipe quem ligar primeiro. Feito para indústrias e distribuidores.',
    price: 'Teste sem cadastro: 10 minutos com dados fictícios.',
    shot: crmShot('oportunidades', 'Lista de clientes do Kairos CRM em ordem de prioridade, com a nota e a última compra de cada um'),
    repliesLabel: 'Mensagens da equipe de vendas chegando no celular do gestor',
    repliesApp: 'kairos',
    wallpaper: asset('/img/crm/papel-de-parede.webp'),
    replies: [
      { from: 'Camila Rocha', when: 'agora', text: 'A Lua Nova voltou! Fechei R$\u00a018.500.' },
      { from: 'Diego Prado', when: 'há 12 min', text: 'Já liguei para os três primeiros.' },
      { from: 'Beatriz Moura', when: 'há 25 min', text: 'A Capixaba pediu outro orçamento.' },
    ],
    outcomes: CRM_BENEFICIOS,
  },
  offer: {
    title: 'Veja com os seus olhos, agora.',
    text: 'A demonstração abre no navegador com uma indústria fictícia: clientes, vendas, metas e funil para você mexer à vontade por 10 minutos.',
    note: 'Sem cadastro e sem cartão. Pode levar até um minuto para abrir. Entra uma pessoa por vez: se a vaga estiver ocupada, a tela mostra quando ela libera.',
    message: 'Olá! Quero uma proposta do Kairos CRM para a minha empresa.',
  },
  numbers: [
    { value: 'Ligado ao ERP', label: 'Clientes, vendas e notas entram sozinhos. Ninguém digita a mesma coisa duas vezes.' },
    { value: 'Quem ligar hoje', label: 'Cada cliente e lead ganha uma nota de prioridade, e o vendedor começa pelo topo da lista.' },
    { value: 'Meta à vista', label: 'Quanto falta vender por dia útil para bater o mês, por vendedor e para a equipe.' },
    { value: 'No celular', label: 'Instala como app e abre na visita ao cliente, no tema claro ou escuro.' },
  ],
  tour: [
    {
      kicker: 'Meu dia',
      title: 'O vendedor abre o sistema e já sabe o que fazer',
      text: 'A tela de entrada junta as tarefas atrasadas, as de hoje e as dos próximos dias, os retornos agendados, a meta da equipe e os negócios que pedem atenção.',
      points: ['Concluir tarefa direto na tela', 'Busca global com Ctrl+K', 'Atalhos favoritos por pessoa'],
      shot: crmShot('meu-dia', 'Tela inicial do Kairos CRM com meta do mês, agenda de tarefas e negócios da equipe'),
    },
    {
      kicker: 'Dashboard',
      title: 'O mês inteiro em uma tela',
      text: 'Vendido, meta, projeção, quanto falta vender por dia útil e pedidos em aberto. O gráfico compara o acumulado com o ritmo da meta, e o ranking mostra cada vendedor.',
      points: ['Funil de orçamentos, pedidos e notas', 'Últimos 12 meses contra a meta', 'Comparativo com o ano anterior'],
      shot: crmShot('dashboard', 'Dashboard do Kairos CRM com vendas do mês, meta, projeção e ranking da equipe'),
    },
    {
      kicker: 'Oportunidades',
      title: 'Quem ligar primeiro, em ordem',
      text: 'Cada cliente e cada lead recebe uma nota de 0 a 100, calculada pela última compra, pelo ramo e pelo histórico. Os leads de prospecção chegam por integração e são cruzados com a base do ERP.',
      points: ['Filtros por tempo sem comprar', 'Lead livre fica com quem fizer o primeiro contato', 'Importação de planilhas'],
      shot: crmShot('oportunidades', 'Lista de oportunidades do Kairos CRM com nota de prioridade de cada empresa'),
    },
    {
      kicker: 'Ficha do cliente',
      title: 'Tudo sobre o cliente, sem abrir outro sistema',
      text: 'Cadastro e compras vindos do ERP, dados da Receita Federal, análise de crédito no SPC, pessoas de contato, anexos e uma linha do tempo com contatos, comentários, notas e tarefas.',
      points: ['Ligar, WhatsApp e e-mail em um clique', 'Propostas e documentos anexados à ficha', 'Consulta de crédito antes de vender a prazo'],
      shot: crmShot('ficha-cliente', 'Ficha do cliente no Kairos CRM com cadastro, compras, negócios e Receita Federal'),
    },
    {
      kicker: 'Funil de vendas',
      title: 'Negócios em quadro, do primeiro contato ao fechamento',
      text: 'Arraste o cartão para mudar a etapa. Cada coluna mostra o total e a previsão ponderada pela probabilidade, e o cartão avisa quando o negócio está parado.',
      points: ['Etapas e probabilidades editáveis', 'Motivo obrigatório quando perde', 'Quadro ou lista'],
      shot: crmShot('funil-escuro', 'Funil de vendas do Kairos CRM em quadro, no tema escuro'),
    },
    {
      kicker: 'Conversas',
      title: 'A equipe conversa sem sair do CRM',
      text: 'Chat interno para vendedores, gestores e escritório, individual ou em grupo. O recado sobre o cliente fica junto do sistema, e não espalhado em grupos pessoais de WhatsApp.',
      points: ['Conversas individuais e com toda a equipe', 'Aviso no celular, mesmo com o Kairos fechado', 'Cada conversa é vista só por quem participa'],
      shot: crmShot('conversas', 'Tela de conversas do Kairos CRM, com a conversa de toda a equipe'),
    },
    {
      kicker: 'Usuários e acessos',
      title: 'Cada pessoa vê só o que precisa',
      text: 'Perfis com cor e telas próprias, verificação em 2 etapas, horário de acesso, dispositivos confiáveis e auditoria de cada ação. As regras ficam no banco de dados, não só na tela.',
      points: ['Login com verificação em 2 etapas', 'Histórico de quem fez o quê', 'Acesso só no horário combinado'],
      shot: crmShot('usuarios-escuro', 'Tela de usuários e acessos do Kairos CRM, no tema escuro, com perfil, situação e verificação em 2 etapas de cada pessoa'),
    },
  ],
  themes: {
    light: crmShot('dashboard', 'Dashboard do Kairos CRM no tema claro'),
    dark: crmShot('dashboard-escuro', 'Dashboard do Kairos CRM no tema escuro'),
  },
  phones: [
    { src: asset('/img/crm/celular-inicio.webp'), alt: 'Tela inicial do Kairos CRM no celular', theme: 'light', bar: '#ddd6c9', height: 1580, time: '10:20' },
    { src: asset('/img/crm/celular-conversas-escuro.webp'), alt: 'Conversas da equipe no Kairos CRM pelo celular, no tema escuro', theme: 'dark', bar: '#0a0b0d', height: 1580, time: '10:20' },
    { src: asset('/img/crm/celular-ficha-lead.webp'), alt: 'Ficha de um cliente no Kairos CRM pelo celular', theme: 'light', bar: '#ddd6c9', height: 1580, time: '10:20' },
  ],
  modules: [
    {
      group: 'Vendas',
      items: [
        { title: 'Dashboard', text: 'Meta, projeção, ranking e comparativos do mês.' },
        { title: 'Relatório de vendas', text: 'Por cliente, produto, vendedor e período, com exportação para Excel.' },
        { title: 'Últimas vendas', text: 'Quem comprou, quando e quanto, com filtros por tempo.' },
        { title: 'Funil de vendas', text: 'Quadro arrastável com previsão ponderada e motivos de perda.' },
        { title: 'Metas', text: 'Meta por vendedor e por mês, copiada do mês anterior em um clique.' },
      ],
    },
    {
      group: 'Clientes',
      items: [
        { title: 'Carteiras', text: 'Painel do gestor para ver e redistribuir clientes entre vendedores.' },
        { title: 'Oportunidades', text: 'Clientes e leads em ordem de prioridade.' },
        { title: 'Contatos', text: 'Retornos agendados e contatos registrados.' },
        { title: 'Campanhas', text: 'Público, prazo, meta e o vendido por vendedor e por produto.' },
      ],
    },
    {
      group: 'Integrações',
      items: [
        { title: 'ERP', text: 'Clientes, vendas, orçamentos e notas sincronizados.' },
        { title: 'Receita Federal e SPC', text: 'Situação cadastral, CNAE, sócios e análise de crédito.' },
        { title: 'WhatsApp pelo kairos AWH', text: 'Mensagens para os clientes do CRM, contratado à parte.' },
      ],
    },
    {
      group: 'Uso diário',
      items: [
        { title: 'Conversas', text: 'Chat da equipe dentro do CRM, individual ou em grupo, com aviso no celular.' },
        { title: 'App instalável', text: 'Ícone na tela inicial do celular e do computador.' },
        { title: 'Claro e escuro', text: 'Segue o sistema ou a escolha da pessoa.' },
        { title: 'Acessibilidade', text: 'Tamanho do texto, densidade, alto contraste e movimento reduzido.' },
      ],
    },
  ],
};

const awhShot = (name: string, alt: string): Shot => ({
  src: asset(`/img/awh/${name}.webp`),
  srcSmall: asset(`/img/awh/${name}-1000.webp`),
  alt,
});

/* Prints do kairos AWH em modo demonstração: empresa, pessoas e telefones são fictícios e nada foi enviado. */
/** Aparecem na página do produto e na janela da página inicial. */
const AWH_BENEFICIOS = [
  {
    title: 'Sua planilha vira a lista',
    text: 'Suba o Excel ou o CSV que você já tem. O painel confere os números e junta os repetidos.',
  },
  {
    title: 'Cada um recebe a sua',
    text: 'O nome, a cidade e o texto mudam de pessoa para pessoa. Vai com imagem, vídeo, áudio ou PDF.',
  },
  {
    title: 'Envia enquanto você trabalha',
    text: 'Respeita o seu horário, faz pausas entre as conversas e não precisa do computador ligado.',
  },
  {
    title: 'Quem não quer, sai',
    text: 'Respondeu SAIR, saiu da lista. Só recebe quem autorizou, o que ajuda a proteger o seu número.',
  },
];

export const kairosAwh: Product = {
  name: 'kairos AWH',
  sales: {
    headline: ['Avise 400 clientes', 'sem copiar e colar.'],
    lead: 'O kairos AWH envia pelo seu WhatsApp, uma mensagem por pessoa, com o nome dela e no seu horário comercial. Você só responde quem se interessou.',
    price: 'A partir de R$\u00a0147 por mês. Na demonstração, simulamos com a sua lista, sem enviar nada.',
    repliesLabel: 'Respostas dos clientes chegando no celular',
    repliesApp: 'whatsapp',
    wallpaper: asset('/img/awh/papel-de-parede.webp'),
    replies: [
      { from: 'Construtora Vale', when: 'agora', text: 'Bom dia! Qual o valor para duas unidades?' },
      { from: 'Paulo Nunes', when: 'há 2 min', text: 'Pode agendar para mim.' },
      { from: 'Larissa Xavier', when: 'há 4 min', text: 'Quero sim. Tem vaga na quinta de manhã?' },
    ],
    outcomes: AWH_BENEFICIOS,
  },
  teaser: {
    title: 'Avise 400 clientes sem copiar e colar.',
    text: 'O kairos AWH envia pelo seu WhatsApp, uma mensagem por pessoa, com o nome dela e no seu horário comercial.',
    points: AWH_BENEFICIOS,
    price: 'A partir de R$\u00a0147 por mês.',
  },
  tagline:
    'Mensagens de WhatsApp para a sua lista de clientes, no horário comercial e no ritmo de uma pessoa. Cada empresa tem o próprio painel, o próprio número e as próprias campanhas.',
  numbers: [
    { value: 'Horário comercial', label: 'Só envia nas faixas de horário que você definir, com fuso e feriados. Fora delas, espera.' },
    { value: 'Ritmo humano', label: 'Intervalos aleatórios, pausas longas e "digitando..." entre uma conversa e outra.' },
    { value: 'Só quem autorizou', label: 'Contato sem autorização fica de fora, e quem responde SAIR sai da lista sozinho.' },
    { value: 'Ao vivo', label: 'Fila, enviados, horário e saúde do número na tela, do computador ou do celular.' },
  ],
  tour: [
    {
      kicker: 'Início',
      title: 'A situação dos envios em uma tela',
      text: 'Ao entrar, a empresa vê se os envios estão ligados, quantas pessoas estão na fila, quantas mensagens saíram hoje e quando o horário comercial abre de novo.',
      points: ['Ligar e pausar com um botão', 'Nota de saúde do número de 0 a 100', 'Limite do plano e do dia à vista'],
      shot: awhShot('inicio', 'Tela inicial do kairos AWH com a situação dos envios, a fila e a saúde do número'),
    },
    {
      kicker: 'Campanhas',
      title: 'Escreva uma vez, cada pessoa recebe a sua versão',
      text: 'A mensagem usa os dados da planilha, como nome e cidade, e variações de texto: cada contato recebe uma combinação diferente. A prévia mostra a conversa como a pessoa vai ver.',
      points: ['Texto, imagem, vídeo, áudio e PDF em sequência', 'Público por etiquetas e período da campanha', 'Previsão do dia e da hora de cada envio'],
      shot: awhShot('campanha', 'Editor de campanha do kairos AWH com a prévia da conversa no WhatsApp'),
    },
    {
      kicker: 'Contatos',
      title: 'A planilha que você já tem vira a lista de envio',
      text: 'Importe o Excel ou o CSV do seu sistema. O painel confere os números, junta repetidos e separa quem autorizou receber mensagens.',
      points: ['Importação de Excel e CSV', 'Etiquetas para separar públicos', 'Descadastro automático por SAIR'],
      shot: awhShot('contatos', 'Lista de contatos do kairos AWH com etiquetas e autorização de cada pessoa'),
    },
    {
      kicker: 'Regras de envio',
      title: 'As proteções ficam sempre ligadas',
      text: 'O ritmo é escolhido entre perfis prontos, com limite por hora e por dia, pausas e aquecimento de número novo. O painel para sozinho se vir falhas seguidas, sinal de bloqueio.',
      points: ['Perfis Conservador e Moderado', 'Várias faixas de horário por dia', 'Aquecimento automático de número novo'],
      shot: awhShot('regras', 'Regras de envio do kairos AWH com ritmo, limites e horário comercial'),
    },
    {
      kicker: 'Histórico',
      title: 'Prestação de contas de cada mensagem',
      text: 'Quem recebeu, quando, por qual campanha e o que aconteceu. O histórico vai para o Excel em um clique e o envio retoma de onde parou se a conexão cair.',
      points: ['Exportação para Excel', 'Não reenvia para quem já recebeu', 'Registro ao vivo dos envios'],
      shot: awhShot('historico', 'Histórico de envios do kairos AWH'),
    },
    {
      kicker: 'Como usar',
      title: 'Um guia com os dados da própria conta',
      text: 'Do QR Code à primeira campanha, passo a passo. Cada etapa mostra se já foi feita, e o guia traz as boas práticas contra bloqueio.',
      points: ['Passos marcados como feitos ou pendentes', 'Boas práticas e dúvidas frequentes', 'Pode ser impresso ou salvo em PDF'],
      shot: awhShot('como-usar', 'Guia Como usar do kairos AWH com os passos da conta'),
    },
  ],
  themes: {
    light: awhShot('campanha', 'Editor de campanha do kairos AWH no tema claro'),
    dark: awhShot('campanha-escuro', 'Editor de campanha do kairos AWH no tema escuro'),
  },
  phones: [
    { src: asset('/img/awh/celular-inicio.webp'), alt: 'Situação dos envios no kairos AWH pelo celular', theme: 'light', bar: '#ddd5ca', height: 1580, time: '10:20' },
    { src: asset('/img/awh/celular-campanha-escuro.webp'), alt: 'Campanha no kairos AWH pelo celular, no tema escuro', theme: 'dark', bar: '#090b0c', height: 1580, time: '10:20' },
    { src: asset('/img/awh/celular-contatos.webp'), alt: 'Contatos no kairos AWH pelo celular', theme: 'light', bar: '#dbd6ca', height: 1580, time: '10:20' },
  ],
  modules: [
    {
      group: 'Envio',
      items: [
        { title: 'Campanhas', text: 'Sequência de mensagens com mídia, variações de texto e roteiros A/B.' },
        { title: 'Horário comercial', text: 'Faixas por dia da semana, fuso horário e feriados.' },
        { title: 'Ritmo e limites', text: 'Intervalos aleatórios, pausas, limite por hora e por dia.' },
        { title: 'Simulação', text: 'Mostra o dia e a hora em que cada mensagem sairia, sem enviar nada.' },
      ],
    },
    {
      group: 'Contatos',
      items: [
        { title: 'Importação', text: 'Excel e CSV, com conferência de números e repetidos.' },
        { title: 'Autorização', text: 'Só recebe quem autorizou; SAIR descadastra na hora.' },
        { title: 'Etiquetas', text: 'Públicos separados para cada campanha.' },
      ],
    },
    {
      group: 'Acompanhamento',
      items: [
        { title: 'Ao vivo', text: 'WhatsApp, envios e horário no topo de todas as telas.' },
        { title: 'Saúde do número', text: 'Nota de 0 a 100 com o que melhorar.' },
        { title: 'Histórico', text: 'Cada envio registrado, com exportação para Excel.' },
      ],
    },
  ],
  plans: [
    {
      name: 'Essencial',
      price: 'R$ 147',
      period: '/mês',
      yearly: 'ou R$ 1.470 por ano',
      text: 'Para começar com uma lista pequena ou um número novo.',
      items: ['1.000 envios por mês', 'Até 3 acessos por número', 'Ritmo Conservador'],
    },
    {
      name: 'Profissional',
      price: 'R$ 297',
      period: '/mês',
      yearly: 'ou R$ 2.970 por ano',
      text: 'Para quem já fala com a carteira de clientes toda semana.',
      items: ['2.000 envios por mês', 'Até 3 acessos por número', 'Ritmo até Moderado'],
    },
    {
      name: 'Completo',
      price: 'R$ 347',
      period: '/mês',
      yearly: 'ou R$ 3.470 por ano',
      text: 'Para usar tudo do AWH e pagar menos por envio.',
      items: [
        '4.000 envios por mês',
        'Até 3 acessos por número',
        'Ritmo até Moderado',
        'Status do WhatsApp agendado',
        'Ligação com o Kairos CRM, contratado à parte',
      ],
      featured: true,
      badge: 'Recomendado',
    },
  ],
  plansNote:
    'No plano anual, você paga 10 meses, usa 12 e não paga a implantação. No mensal, ela custa R$\u00a0297, uma vez. Precisa de mais números? Cada um a mais sai por R$\u00a0247 por mês, ou R$\u00a0197 a partir de 5 números, com limite e acessos próprios.',
  faq: [
    {
      q: 'Meu número pode ser bloqueado?',
      a: 'O risco existe em qualquer envio em volume, e nenhuma ferramenta pode prometer o contrário. O kairos AWH reduz esse risco: envia só para quem autorizou, no horário comercial, com ritmo de pessoa, aquecimento de número novo e parada automática quando vê falhas seguidas.',
    },
    {
      q: 'Como fica a LGPD?',
      a: 'O painel só envia para contatos marcados como autorizados, registra cada envio e descadastra automaticamente quem responde SAIR. A autorização dos contatos e a finalidade das mensagens continuam sendo da sua empresa.',
    },
    {
      q: 'Preciso deixar o computador ligado?',
      a: 'Não. O painel fica num servidor e envia sozinho no horário que você definiu. O celular com o WhatsApp só precisa ficar com internet.',
    },
    {
      q: 'O que conta como um envio?',
      a: 'Cada contato que recebeu a campanha, mesmo que ela tenha várias mensagens. Falha e número sem WhatsApp não contam. Com 80% do limite usado, o painel avisa; com 100%, os envios param e nada é cobrado a mais. O limite renova no dia 1º.',
    },
    {
      q: 'Funciona junto com o Kairos CRM?',
      a: 'Sim, no plano Completo. O CRM é outro produto, contratado à parte, e o AWH também funciona sem ele. A integração usa a API do Kairos CRM: os contatos de uma etapa ou segmento viram o público da campanha, e cada envio fica registrado na ficha do cliente.',
    },
  ],
  copy: {
    themes: {
      kicker: 'Claro e escuro',
      strong: 'O mesmo visual',
      soft: 'do Kairos CRM.',
      text: 'Papel, tinta e o dourado da marca Kairos, no tema claro ou escuro. Arraste a linha para comparar as duas versões do editor de campanha.',
    },
    phones: {
      kicker: 'No celular',
      strong: 'Acompanhe de qualquer lugar.',
      soft: 'Pause com um toque.',
      text: 'O painel funciona no navegador do celular: veja a fila, os enviados e a saúde do número, e ligue ou pause os envios sem abrir o computador.',
    },
    cta: 'Quer ver o kairos AWH com a sua lista de contatos? Marque uma conversa e montamos uma simulação: o painel mostra o dia e a hora de cada mensagem, sem enviar nada.',
    note: 'Prints do painel em modo de demonstração: empresa, pessoas e telefones são fictícios e nenhuma mensagem foi enviada.',
  },
};

export const cases: Case[] = [
  {
    slug: 'kairos-crm',
    unit: 'tech',
    client: 'Produto Kairos',
    title: 'Kairos CRM',
    period: '2026',
    role: 'Produto próprio: arquitetura, design e desenvolvimento',
    summary:
      'Nosso CRM web para indústrias e distribuidores B2B: carteira, oportunidades, funil, metas e campanhas num só lugar, integrado ao ERP. Em uso no time comercial de uma indústria de aquecimento e automação.',
    challenge:
      'Indústrias que vendem para outras empresas têm carteira grande, catálogo técnico e ciclos longos. O ERP registra a nota, mas não diz quem ligar hoje, qual cliente parou de comprar nem quanto falta para a meta. Isso ficava em planilhas e na memória de cada vendedor.',
    approach:
      'Construímos o Kairos CRM em cima dos dados que a empresa já tem: o ERP alimenta clientes e vendas, e o CRM organiza o trabalho do vendedor e a visão do gestor. Regras e permissões ficam no banco de dados, com auditoria de cada ação, e a entrega foi por módulos, testados com o time.',
    delivered: [
      'Tela "Meu dia" com tarefas, retornos e meta da equipe',
      'Dashboard do mês com projeção, ranking e comparativos',
      'Oportunidades com nota de prioridade e leads de prospecção integrados',
      'Ficha do cliente com Receita Federal, SPC, anexos e linha do tempo',
      'Funil de vendas em quadro, campanhas e metas por vendedor',
      'Perfis de acesso, verificação em 2 etapas, horário de acesso e auditoria',
      'Simulador da Reforma Tributária pela calculadora oficial da Receita',
      'Chat interno da equipe, com aviso no celular',
      'App instalável, tema claro e escuro e conector para assistentes de IA',
    ],
    stack: ['React + TypeScript', 'Python (FastAPI)', 'PostgreSQL', 'PWA', 'OAuth 2.1', 'MCP (IA)', 'Integração com ERP'],
    cover: {
      kind: 'image',
      src: asset('/img/crm/dashboard-1000.webp'),
      alt: 'Dashboard do Kairos CRM com vendas do mês, meta e ranking da equipe',
      real: true,
    },
    link: {
      href: kairosCrm.demoUrl!,
      label: 'Testar a demonstração',
      note: 'Sem cadastro: 10 minutos com dados fictícios.',
    },
    featured: true,
    product: kairosCrm,
  },
  {
    slug: 'kairos-awh',
    unit: 'tech',
    client: 'Produto Kairos',
    title: 'kairos AWH',
    period: '2026',
    role: 'Produto próprio: arquitetura, design e desenvolvimento',
    summary:
      'Nosso painel de mensagens no WhatsApp: cada empresa conecta o próprio número, importa a planilha de contatos e monta campanhas que saem no horário comercial, no ritmo de uma pessoa e só para quem autorizou.',
    challenge:
      'Avisar a carteira inteira pelo WhatsApp tomava horas de alguém copiando e colando, ou virava disparo em massa: tudo de uma vez, fora de hora, para quem nunca pediu, e o número acabava bloqueado.',
    approach:
      'Construímos um painel em que as proteções vêm ligadas e o cliente não consegue desligar: horário comercial, intervalos aleatórios, limites por hora e por dia, aquecimento de número novo, autorização obrigatória e descadastro por SAIR. Cada empresa tem login, equipe e plano próprios.',
    delivered: [
      'Conexão do WhatsApp pelo QR Code, por empresa',
      'Importação de contatos por Excel e CSV, com autorização e etiquetas',
      'Campanhas com texto, imagem, vídeo, áudio e PDF, variações e prévia da conversa',
      'Horário comercial, ritmo, limites e aquecimento de número novo',
      'Situação ao vivo, nota de saúde do número e histórico exportável',
      'Painel da Kairos para empresas, planos, pagamentos, suporte e auditoria',
      'Verificação em 2 etapas, perfis de acesso e dados criptografados',
    ],
    stack: ['React', 'Node.js (Express)', 'SQLite', 'WhatsApp', 'Docker + HTTPS', '2FA (TOTP)'],
    cover: {
      kind: 'image',
      src: asset('/img/awh/inicio-1000.webp'),
      alt: 'Tela inicial do kairos AWH com a situação dos envios e a saúde do número',
      real: true,
    },
    link: {
      href: whatsappLink('Olá! Quero conhecer o kairos AWH.'),
      label: 'Agendar uma demonstração',
      note: 'Mostramos o painel com uma simulação da sua lista, sem enviar nada.',
    },
    product: kairosAwh,
  },
  {
    slug: 'site-institucional-industrial',
    unit: 'tech',
    client: 'Indústria de aquecimento',
    title: 'Site institucional industrial',
    period: '2026',
    role: 'Design e desenvolvimento',
    summary:
      'Novo site de um fabricante de resistências elétricas, sensores e controladores de temperatura com mais de 20 anos de mercado, com foco em apresentar o portfólio técnico e gerar contatos comerciais.',
    challenge:
      'O portfólio técnico de resistências, sensores e controladores precisava ser encontrado no Google e virar contato comercial, sem depender de um tema pronto e lento.',
    approach:
      'Organizamos o conteúdo por linhas de solução e publicamos HTML pré-renderizado, com SEO técnico, GA4, WhatsApp e loja virtual integrados.',
    delivered: [
      'Estrutura por linhas de solução: resistências, controladores, sensores e automação',
      'HTML pré-renderizado: conteúdo indexável sem depender de JavaScript',
      'SEO técnico com canonical, Open Graph e Twitter Cards',
      'GA4 para medir contatos; WhatsApp e loja virtual integrados',
      'Build com Vite e preload de fontes para carregamento rápido',
    ],
    stack: ['Vite', 'Pré-renderização', 'SEO técnico', 'GA4'],
    link: { href: 'https://gruponobrebrasil.com/', label: 'Ver site no ar' },
    cover: { kind: 'image', src: asset('/img/photos/nobre-site.webp'), alt: 'Página inicial do site institucional da indústria', real: true },
    featured: true,
  },
  {
    slug: 'reativacao-de-marketplaces',
    unit: 'commerce',
    client: 'Varejo multicanal',
    title: 'Reativação de quatro marketplaces',
    period: '2023 – 2025',
    role: 'Operação de e-commerce',
    summary:
      'Shopee, Amazon, Magalu e B2W estavam parados. Reestruturamos catálogo, preços e campanhas, com a operação integrada ao ERP Bling.',
    challenge:
      'As contas na Shopee, Amazon, Magalu e B2W estavam paradas, com catálogo desatualizado e sem política de preço por canal.',
    approach:
      'Recadastramos o catálogo, definimos o preço de cada canal a partir da margem e integramos pedidos, estoque e notas fiscais ao Bling para tocar a operação no dia a dia.',
    delivered: [
      'Recadastro e otimização do catálogo nos quatro canais',
      'Política de preço por canal e atualização contínua',
      'Integração de pedidos, estoque e NF-e via Bling',
      'Atendimento e acompanhamento diário de vendas',
    ],
    stack: ['Shopee', 'Amazon', 'Magalu', 'B2W', 'Bling', 'NF-e'],
    metric: { value: 'R$ 2M+', label: 'faturados no primeiro ano' },
    cover: { kind: 'image', src: asset('/img/photos/case-varejo.jpg'), alt: 'Pessoa embalando pedidos em caixas de papelão' },
    featured: true,
  },
  {
    slug: 'loja-do-zero-ao-full',
    unit: 'commerce',
    client: 'Loja online',
    title: 'Loja online, do zero ao Full',
    period: '2025 – atual',
    role: 'Operação de e-commerce',
    summary:
      'Loja estruturada desde a abertura para atingir a reputação, o volume e o giro exigidos pelo Mercado Livre.',
    challenge:
      'Abrir uma loja nova no Mercado Livre e chegar rápido à reputação, ao volume e ao giro exigidos para entrar no Full.',
    approach:
      'Estruturamos a loja desde o primeiro anúncio, com preço por SKU, fluxo de caixa, compras e campanhas acompanhados de perto.',
    delivered: [
      'Estruturação da loja para atingir reputação, volume e giro exigidos pelo Mercado Livre',
      'Fluxo de caixa, precificação e controle de margem por SKU',
      'Negociação com fornecedores e gestão de estoque',
      'Campanhas, pós-venda e automação de rotinas',
    ],
    stack: ['Mercado Livre', 'Full', 'Precificação', 'Fluxo de caixa'],
    metric: { value: '< 90 dias', label: 'até a liberação do Full' },
    cover: { kind: 'image', src: asset('/img/photos/case-loja.jpg'), alt: 'Pessoa segurando sacolas de compras' },
    featured: true,
  },
  {
    slug: 'embarque-por-reconhecimento-facial',
    unit: 'tech',
    client: 'Transporte escolar',
    title: 'Embarque escolar por reconhecimento facial',
    period: '2026',
    role: 'Desenvolvimento (projeto em grupo)',
    summary:
      'Câmera na porta do ônibus identifica o aluno e registra o embarque, evitando que um aluno siga no veículo errado.',
    challenge:
      'Evitar que um aluno embarque no ônibus errado ou siga viagem sem registro de embarque.',
    approach:
      'Uma câmera na porta do ônibus identifica o aluno e aplica as regras de embarque, recusa e transferência, com histórico salvo em banco na nuvem.',
    delivered: [
      'Pipeline YOLOv8 → CLAHE → ArcFace com distância de cosseno (limiar 0,68)',
      'Regras de embarque, recusa e transferência com histórico',
      'MySQL em nuvem com SSL; senhas com PBKDF2',
      'App desktop PySide6 e executável Windows via PyInstaller',
    ],
    stack: ['Python', 'OpenCV', 'YOLOv8', 'DeepFace', 'MySQL', 'PySide6'],
    link: { href: 'https://www.youtube.com/watch?v=lbcazQpTB08', label: 'Ver demonstração' },
    cover: { kind: 'image', src: asset('/img/photos/case-transporte.webp'), alt: 'Crianças com mochila embarcando em um ônibus escolar' },
  },
  {
    slug: 'monitoramento-com-alerta',
    unit: 'tech',
    client: 'SafeHome',
    title: 'Monitoramento com alerta no Telegram',
    period: '2026',
    role: 'Desenvolvimento',
    summary:
      'Câmeras residenciais com reconhecimento facial que enviam alerta com foto quando um rosto desconhecido é confirmado.',
    challenge:
      'Receber aviso na hora em que um desconhecido aparece nas câmeras, sem alarme falso a cada movimento.',
    approach:
      'O sistema confirma o rosto em análises consecutivas antes de enviar o alerta com foto pelo Telegram.',
    delivered: [
      'Webcam ou câmera IP via RTSP, com reconexão automática',
      'Confirmação em análises consecutivas para evitar falso positivo',
      'API local com vídeo MJPEG ao vivo e recarga de cadastro sem reinício',
      'Persistência em PostgreSQL e painel em CustomTkinter',
    ],
    stack: ['Python', 'OpenCV', 'PostgreSQL', 'Telegram Bot API', 'RTSP'],
    link: { href: 'https://github.com/LuizVilarinho0/safehome', label: 'Código no GitHub' },
    cover: { kind: 'image', src: asset('/img/photos/case-safehome.jpg'), alt: 'Câmera de segurança instalada no teto' },
  },
  {
    slug: 'midia-paga-para-agencia',
    unit: 'commerce',
    client: 'Agência de marketing',
    title: 'Mídia paga para clientes de agência',
    period: '2025 – 2026',
    role: 'Mídia paga',
    summary:
      'Acompanhamento diário de campanhas de Meta Ads e Google Ads, ligando métricas de mídia ao resultado comercial.',
    challenge:
      'Os clientes da agência precisavam ligar o investimento em mídia ao resultado comercial, e não apenas a cliques.',
    approach:
      'Acompanhamento diário de CTR, CPC, CPA e ROAS, com ajustes de público, criativo e orçamento e reporte ao cliente.',
    delivered: [
      'Monitoramento diário de CTR, CPC, CPA e ROAS',
      'Apoio a otimizações de público, criativo e orçamento',
      'Análise de desempenho e reporte ao cliente',
    ],
    stack: ['Meta Ads', 'Google Ads', 'Análise de desempenho'],
    cover: { kind: 'image', src: asset('/img/photos/case-agencia.jpg'), alt: 'Notebook com gráficos de desempenho de campanhas' },
  },
  {
    slug: 'organizador-de-arquivos',
    unit: 'tech',
    client: 'Open source',
    title: 'Automação de organização de arquivos',
    period: '2026',
    role: 'Desenvolvimento',
    summary: 'CLI em Python que classifica arquivos de um diretório em subpastas por tipo, com simulação antes de mover.',
    challenge:
      'Pastas de download e de trabalho acumulam centenas de arquivos misturados.',
    approach:
      'Uma ferramenta de linha de comando separa os arquivos por tipo, com simulação antes de mover e testes automatizados.',
    delivered: [
      'Tipagem completa com mypy --strict',
      'Testes com pytest para lógica, CLI e casos de borda',
      'Modo --dry-run e tratamento de nomes duplicados',
    ],
    stack: ['Python', 'pytest', 'mypy', 'argparse'],
    link: { href: 'https://github.com/LuizVilarinho0/File-Organizer-Automa-o-de-Arquivos', label: 'Código no GitHub' },
    cover: { kind: 'image', src: asset('/img/photos/case-automacao.jpg'), alt: 'Notebook com código aberto no editor' },
  },
];

/* ------------------------------------------------------------------ */
/* Planos                                                              */
/* Sem preço publicado: cada plano leva a um pedido de orçamento.      */
/* ------------------------------------------------------------------ */

export type Plan = {
  name: string;
  forWho: string;
  /** Chamada no lugar do preço ("Faça um orçamento", "Consulte valores"…). */
  quote: string;
  /** Como é cobrado: pagamento único, mensal, por projeto. */
  billing: string;
  includes: string[];
  sla: string;
  cta: string;
  message: string;
  featured?: boolean;
};

export const pricing: { id: 'commerce' | 'tech'; label: string; note: string; plans: Plan[] }[] = [
  {
    id: 'commerce',
    label: 'E-commerce',
    note:
      'Os orçamentos não incluem verba de mídia, tarifas dos marketplaces nem custos de frete. Contrato mensal com aviso prévio de 30 dias, sem multa de fidelidade.',
    plans: [
      {
        name: 'Diagnóstico',
        forWho: 'Para entender onde a operação perde margem antes de contratar a gestão.',
        quote: 'Faça um orçamento',
        billing: 'Pagamento único',
        includes: [
          'Auditoria de até 2 canais e 200 SKUs',
          'Margem de contribuição por SKU e por canal',
          'Análise de anúncios, Ads e reputação',
          'Plano de ação de 90 dias priorizado por impacto',
          'Reunião de apresentação de 1 h',
        ],
        sla: 'Entrega em 7 dias úteis',
        cta: 'Agendar diagnóstico',
        message: 'Olá! Quero um orçamento do Diagnóstico de operação.',
      },
      {
        name: 'Gestão Essencial',
        forWho: 'Para operações em um marketplace que precisam de rotina e método.',
        quote: 'Consulte valores',
        billing: 'Mensal, sem fidelidade',
        includes: [
          '1 marketplace, até 150 SKUs ativos',
          'Cadastro, otimização e precificação',
          'Gestão de Ads com meta de TACOS',
          'Reputação e atendimento pós-venda',
          'Relatório mensal de indicadores',
        ],
        sla: 'Reunião mensal · resposta em até 1 dia útil',
        cta: 'Quero o Essencial',
        message: 'Olá! Quero consultar os valores do plano Gestão Essencial.',
      },
      {
        name: 'Gestão Multicanal',
        forWho: 'Para quem vende em vários canais e quer um único responsável pela operação.',
        quote: 'Peça uma proposta',
        billing: 'Mensal, sem fidelidade',
        includes: [
          'Até 3 marketplaces, até 500 SKUs ativos',
          'Tudo do Essencial, em todos os canais',
          'Full / FBA e planejamento de reposição',
          'Dashboard de vendas, margem e Ads atualizado',
          'Automações de preço e alertas de estoque',
        ],
        sla: 'Reunião quinzenal · resposta no mesmo dia útil',
        cta: 'Quero o Multicanal',
        message: 'Olá! Quero uma proposta do plano Gestão Multicanal.',
        featured: true,
      },
      {
        name: 'Performance',
        forWho: 'Para operações acima de R$ 150 mil/mês que preferem remuneração ligada ao resultado.',
        quote: 'Proposta sob medida',
        billing: 'Fee mensal + % sobre as vendas',
        includes: [
          'Escopo do Multicanal, canais ilimitados',
          'Metas trimestrais definidas em contrato',
          'Revisão do percentual a cada 6 meses',
          'Atendimento prioritário',
        ],
        sla: 'Reunião semanal · canal dedicado',
        cta: 'Falar sobre Performance',
        message: 'Olá! Quero uma proposta do modelo Performance (fee + percentual sobre vendas).',
      },
    ],
  },
  {
    id: 'tech',
    label: 'Desenvolvimento',
    note:
      'Pagamento em 50% na aprovação e 50% na entrega, ou parcelado em até 6x. Domínio e hospedagem de terceiros são contratados em nome do cliente.',
    plans: [
      {
        name: 'Landing Page',
        forWho: 'Para campanhas, lançamentos e captação de leads.',
        quote: 'Peça um orçamento',
        billing: 'Por projeto',
        includes: [
          '1 página com até 7 seções, layout sob medida',
          'Responsiva, Lighthouse 90+',
          'Formulário ou WhatsApp com eventos GA4',
          'SEO on-page e Open Graph',
          '2 rodadas de ajustes',
        ],
        sla: 'Entrega em 10 a 15 dias úteis',
        cta: 'Orçar landing page',
        message: 'Olá! Quero orçar uma Landing Page.',
      },
      {
        name: 'Site Institucional',
        forWho: 'Para empresas que precisam de presença digital profissional e indexável.',
        quote: 'Solicite uma proposta',
        billing: 'Por projeto',
        includes: [
          'Até 8 páginas ou seções, design exclusivo',
          'HTML pré-renderizado e dados estruturados',
          'Core Web Vitals no verde',
          'GA4, Search Console e pixel configurados',
          'Treinamento e 30 dias de suporte',
        ],
        sla: 'Entrega em 20 a 30 dias úteis',
        cta: 'Orçar site institucional',
        message: 'Olá! Quero orçar um Site Institucional.',
        featured: true,
      },
      {
        name: 'Sistema / CRM',
        forWho: 'Para processos que já não cabem em planilha: vendas, pedidos, cadastro.',
        quote: 'Orçamento sob medida',
        billing: 'Por projeto, em etapas',
        includes: [
          'Levantamento de requisitos e protótipo navegável',
          'Módulos sob medida com perfis de acesso',
          'Banco relacional, backups e trilha de auditoria',
          'Dashboards gerenciais',
          'Entrega por sprints de 2 semanas',
        ],
        sla: 'Projetos de 6 a 12 semanas',
        cta: 'Orçar sistema',
        message: 'Olá! Quero orçar um Sistema / CRM sob medida.',
      },
      {
        name: 'Sustentação',
        forWho: 'Para manter site ou sistema seguro, atualizado e evoluindo.',
        quote: 'Consulte valores',
        billing: 'Mensal',
        includes: [
          'Monitoramento de disponibilidade',
          'Atualizações de segurança e dependências',
          'Até 4 h de ajustes por mês',
          'Backups verificados',
        ],
        sla: 'Correções críticas em até 24 h',
        cta: 'Quero a sustentação',
        message: 'Olá! Quero consultar os valores do plano de Sustentação.',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Método                                                              */
/* ------------------------------------------------------------------ */

export const steps = [
  {
    code: 'D+0',
    title: 'Imersão',
    text: 'Acesso às contas, ERP e planilhas. Entrevista com o responsável pelo negócio e mapeamento do processo atual.',
  },
  {
    code: 'D+7',
    title: 'Diagnóstico',
    text: 'Margem de contribuição por SKU e canal, qualidade de anúncios, eficiência de Ads e gargalos operacionais.',
  },
  {
    code: 'D+10',
    title: 'Plano de 90 dias',
    text: 'Ações priorizadas por impacto em receita e margem, com metas mensuráveis e responsáveis definidos.',
  },
  {
    code: 'D+30',
    title: 'Execução e automação',
    text: 'Operação diária em andamento. Tarefas repetitivas viram rotinas automáticas e os dados chegam a um painel único.',
  },
  {
    code: 'Mensal',
    title: 'Reporte e revisão',
    text: 'Relatório de indicadores, comparação com as metas e ajuste do plano para o ciclo seguinte.',
  },
];

/* ------------------------------------------------------------------ */
/* Sobre                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  // O significado do nome, mostrado no card ao lado do texto.
  brand: [
    {
      word: 'Chronos',
      translation: 'o tempo do relógio',
      meaning: 'Para os gregos, o tempo que passa em sequência: dias, meses, relatórios.',
      inPractice: 'A rotina da operação, que precisa rodar todos os dias.',
    },
    {
      word: 'Kairós',
      translation: 'o momento certo',
      meaning: 'O instante oportuno, em que agir faz toda a diferença.',
      inPractice: 'Ajustar preço, estoque ou campanha na hora em que os dados pedem.',
    },
  ],
  paragraphs: [
    'A Kairos nasceu de uma constatação prática: a maioria das operações de e-commerce perde margem em processos manuais que poderiam ser automatizados, e a maioria das software houses não conhece a rotina de um marketplace.',
    'A empresa reúne a operação diária de marketplaces (catálogo, precificação, mídia e logística) e a engenharia de software. Quem opera a loja é quem constrói as ferramentas que a aceleram: integrações, painéis e automações sob medida.',
  ],
  facts: [
    { term: 'Atuação', value: 'E-commerce e Desenvolvimento' },
    { term: 'Canais', value: 'Mercado Livre, Shopee, Amazon e Magalu' },
    { term: 'Base', value: 'Ribeirão Preto, SP · atendimento em todo o Brasil' },
  ],
  // Princípios de trabalho da empresa
  principles: [
    { title: 'Dados antes de opinião', text: 'Preço, anúncio e mídia partem da margem de contribuição por SKU e por canal.' },
    { title: 'Automação como regra', text: 'Tarefas repetitivas viram rotinas automáticas. O tempo vai para as decisões.' },
    { title: 'Tudo no nome do cliente', text: 'Contas de marketplace no seu CNPJ. Código-fonte no seu repositório.' },
    { title: 'Prazo e reporte', text: 'Cada etapa tem prazo, entregável e indicador acompanhado.' },
  ],
  stack: {
    'E-commerce': ['Mercado Livre', 'Shopee', 'Amazon', 'Magalu', 'Bling', 'Mercado Ads', 'Meta Ads', 'Google Ads'],
    Desenvolvimento: ['TypeScript', 'React', 'Vite', 'Python', 'PHP', 'SQL', 'PostgreSQL', 'MySQL', 'OpenCV', 'REST APIs'],
  },
};

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const faq = [
  {
    q: 'Com quais canais vocês trabalham?',
    a: 'Mercado Livre, Shopee, Amazon, Magalu, Americanas e lojas próprias. A operação pode ser em um canal ou em vários simultaneamente, integrada ao seu ERP.',
  },
  {
    q: 'Existe fidelidade ou multa de cancelamento?',
    a: 'Não. Os planos de gestão são mensais, com aviso prévio de 30 dias. O plano Performance tem metas trimestrais, mas também pode ser encerrado com aviso prévio.',
  },
  {
    q: 'As contas e o código continuam sendo meus?',
    a: 'Sim. As contas dos marketplaces permanecem no CNPJ do cliente, com acesso via usuário de colaborador. Em projetos de tecnologia, o código-fonte é entregue no repositório do cliente.',
  },
  {
    q: 'Minha loja está parada. Ainda faz sentido?',
    a: 'Sim. Reativação é uma das frentes em que mais atuamos. Em uma operação de varejo multicanal, quatro marketplaces parados passaram de R$ 2 milhões em faturamento no primeiro ano.',
  },
  {
    q: 'A verba de Ads está incluída no valor?',
    a: 'Não. A gestão das campanhas está incluída; o investimento em mídia é pago pelo cliente diretamente à plataforma e definido em conjunto no plano de ação.',
  },
  {
    q: 'Vocês desenvolvem para empresas que não são e-commerce?',
    a: 'Sim. Sites institucionais, CRMs e sistemas internos atendem qualquer segmento. Um exemplo é o Kairos CRM, nosso sistema comercial, em uso numa indústria de aquecimento e automação, que também ganhou um site institucional novo.',
  },
  {
    q: 'Em quanto tempo aparecem resultados?',
    a: 'Ajustes de preço e anúncio costumam mostrar efeito nas primeiras semanas. Ganhos estruturais, como reputação, Full e escala de Ads, aparecem entre 60 e 90 dias. O plano de ação define metas para cada horizonte.',
  },
  {
    q: 'Como é a forma de pagamento?',
    a: 'Gestão: boleto ou PIX mensal. Projetos de tecnologia: 50% na aprovação e 50% na entrega, ou parcelado em até 6x. Emitimos nota fiscal.',
  },
];

/* ------------------------------------------------------------------ */
/* Depoimentos                                                         */
/* Enquanto a lista estiver vazia, a seção não aparece no site.        */
/* Use apenas depoimentos reais, com autorização do cliente.           */
/* ------------------------------------------------------------------ */

export type Testimonial = { quote: string; name: string; role: string; company: string };

export const testimonials: Testimonial[] = [
  // {
  //   quote: 'Texto do depoimento, nas palavras do cliente.',
  //   name: 'Nome Sobrenome',
  //   role: 'Cargo',
  //   company: 'Empresa',
  // },
];

/* ------------------------------------------------------------------ */
/* Formulário de contato                                               */
/* ------------------------------------------------------------------ */

export const contactForm = {
  services: [
    'Diagnóstico de operação',
    'Gestão de marketplaces',
    'Landing page',
    'Site institucional',
    'Sistema / CRM sob medida',
    'Automação ou integração',
    'Outro',
  ],
  revenue: ['Ainda não vendo', 'Até R$ 30 mil/mês', 'R$ 30 a 100 mil/mês', 'R$ 100 a 500 mil/mês', 'Acima de R$ 500 mil/mês'],
};
