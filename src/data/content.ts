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
  // Aparece no rodapé, na Política de Privacidade e nos termos.
  cnpj: '63.528.676/0001-72',
  // Nome empresarial, como está no CNPJ. Usado na Política de Privacidade e nos termos (src/data/legal.ts).
  legalName: '63.528.676 Luiz Fernando Carvalho Vilarinho da Silva',
  // Endereço completo. Vazio = os textos mostram só a cidade.
  address: '',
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
  trafego: 'Olá! Quero anunciar no Google e no Instagram e gostaria de conversar sobre tráfego pago.',
  seo: 'Olá! Quero que a minha empresa apareça no Google e gostaria de conversar sobre SEO.',
  tecnologia: 'Olá! Tenho um projeto de site, sistema ou automação e gostaria de um orçamento.',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/sobre/', label: 'Sobre nós' },
  { href: '/servicos/', label: 'Serviços' },
  { href: '/projetos/', label: 'Projetos' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contato/', label: 'Contato' },
];

/* ------------------------------------------------------------------ */
/* Hero e introdução                                                   */
/* ------------------------------------------------------------------ */

export const hero = {
  eyebrow: 'E-commerce · Desenvolvimento',
  // Última linha em destaque (pêssego).
  title: ['E-commerce e software', 'no momento certo.'],
  lead: 'A Kairos cuida de marketplaces, tráfego pago e SEO, e desenvolve sites, sistemas e automações para empresas que querem crescer com margem.',
  // Foto CC0 (Thomas Elliott, Wikimedia Commons). Decorativa: o texto do hero já diz tudo.
  image: {
    src: asset('/img/photos/hero-noite.webp'),
    srcSmall: asset('/img/photos/hero-noite-1280.webp'),
    srcMobile: asset('/img/photos/hero-noite-mobile.webp'),
  },
  // Números do rodapé do hero. Os R$ 2 milhões vêm da reativação dos quatro marketplaces (página em Projetos).
  stats: [
    { value: 'R$ 2M+', label: 'Faturados no 1º ano de lojas reativadas' },
    { value: '3+ anos', label: 'Cuidando de marketplaces' },
    { value: '2 sistemas', label: 'Próprios: CRM e AWH' },
  ],
  // O que tranquiliza quem chega. Cada item precisa bater com os planos e as perguntas frequentes.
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
  title: ['Lojas cuidadas pela margem.', 'Sistemas feitos para a rotina.'],
  text:
    'Preço, anúncio e estoque decididos pelo que sobra em cada venda. E os sites e sistemas que fazem esse trabalho render, feitos pela mesma equipe.',
  since: 'DESDE 2023',
};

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
/* Serviços                                                            */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: string;
  unit: 'E-commerce' | 'Marketing' | 'Desenvolvimento';
  title: string;
  text: string;
  items: string[];
  image: { src: string; alt: string };
  cta: string;
  message: string;
  related: string[];
};

export const servicesIntro = {
  title: ['Cinco serviços.', 'Uma equipe só.'],
  text: 'Quem cuida da sua loja também faz o site, os anúncios e o sistema. Contrate um serviço ou junte os que precisar.',
};

export const services: Service[] = [
  {
    unit: 'E-commerce',
    slug: 'operacao-de-marketplaces',
    title: 'Operação de marketplaces',
    text: 'Cuidamos da sua loja no Mercado Livre, na Shopee, na Amazon e no Magalu todos os dias. As contas continuam no seu CNPJ.',
    items: [
      'Anúncios com título, fotos e ficha técnica completos',
      'Preço calculado por canal, pelo que sobra em cada venda',
      'Campanhas dentro do Mercado Livre, da Shopee e da Amazon',
      'Estoque para o Full e reposição antes de faltar',
      'Reputação, prazos e reclamações acompanhados',
    ],
    image: { src: asset('/img/photos/servico-commerce.webp'), alt: 'Carrinho de compras com caixas sobre um notebook aberto em uma loja online' },
    cta: 'Agendar diagnóstico',
    message: messages.diagnostico,
    related: ['reativacao-de-marketplaces', 'loja-do-zero-ao-full', 'midia-paga-para-agencia'],
  },
  {
    unit: 'Marketing',
    slug: 'trafego-pago',
    title: 'Tráfego pago',
    text: 'Anúncios no Google, no Instagram e no Facebook, acompanhados de perto e medidos pelo que voltou em venda ou contato.',
    items: [
      'Campanhas no Google Ads e no Meta Ads (Instagram e Facebook)',
      'Medição de vendas e contatos instalada antes do primeiro anúncio',
      'Ajuste de público, anúncio e verba ao longo do mês',
      'Página de destino, quando o site atual não ajuda',
      'Relatório com o que foi investido e o que voltou',
    ],
    image: { src: asset('/img/pessoas/grafico.webp'), alt: 'Gráfico de resultados em um notebook' },
    cta: 'Falar sobre anúncios',
    message: messages.trafego,
    related: ['midia-paga-para-agencia'],
  },
  {
    unit: 'Marketing',
    slug: 'seo',
    title: 'SEO',
    text: 'Seu site organizado para ser encontrado por quem já procura o que você vende, no Google e nas respostas de IA.',
    items: [
      'Pesquisa do que os seus clientes digitam no Google',
      'Títulos, textos e páginas organizados por assunto',
      'Correção do que atrapalha: site lento, link quebrado, página repetida',
      'Search Console e Perfil da Empresa no Google configurados',
      'Conteúdo para blog com as dúvidas do seu cliente',
    ],
    image: { src: asset('/img/pessoas/no-notebook.webp'), alt: 'Pessoa pesquisando no notebook' },
    cta: 'Falar sobre SEO',
    message: messages.seo,
    related: [],
  },
  {
    unit: 'Desenvolvimento',
    slug: 'sites-e-landing-pages',
    title: 'Sites e landing pages',
    text: 'Site feito para a sua empresa, que abre rápido no celular e leva quem visita até o seu WhatsApp.',
    items: [
      'Desenho próprio, sem tema pronto',
      'Páginas rápidas e fáceis de ler no celular',
      'Pronto para o Google e para as prévias de link no WhatsApp',
      'Medição de visitas e contatos instalada',
      'Ligação com WhatsApp, agenda e e-mail',
    ],
    image: { src: asset('/img/photos/servico-web.webp'), alt: 'Pessoa trabalhando em um notebook' },
    cta: 'Orçar um site',
    message: messages.tecnologia,
    related: [],
  },
  {
    unit: 'Desenvolvimento',
    slug: 'sistemas-crm-e-automacao',
    title: 'Sistemas, CRM e automação',
    text: 'O sistema que tira a sua equipe da planilha: clientes, vendas, orçamentos e relatórios no mesmo lugar.',
    items: [
      'Telas desenhadas para o seu jeito de trabalhar',
      'Cada pessoa vê só o que precisa',
      'Ligação com o ERP, os marketplaces e o Google',
      'Relatórios e avisos que saem sozinhos',
      'Backup e registro de quem fez o quê',
    ],
    image: { src: asset('/img/photos/servico-sistemas.webp'), alt: 'Notebook exibindo um painel de indicadores' },
    cta: 'Orçar um sistema',
    message: messages.tecnologia,
    related: ['kairos-crm', 'kairos-awh'],
  },
];

/* ------------------------------------------------------------------ */
/* Cases                                                               */
/* ------------------------------------------------------------------ */

export type Case = {
  slug: string;
  unit: 'commerce' | 'tech';
  client: string;
  title: string;
  period: string;
  summary: string;
  metric?: { value: string; label: string };
  /** Link externo; `note` aparece embaixo do botão no topo da página. */
  link?: { href: string; label: string; note?: string };
  // real: true = print do próprio projeto (as demais são fotos de banco com licença CC0).
  cover: { src: string; alt: string; real?: boolean };
  /** Experiência anterior dos sócios: fica no grupo "A experiência que trouxemos" da página Projetos. */
  before?: boolean;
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
  /** Termos de uso do produto, com link, abaixo dos planos (opcional). */
  terms?: { text: string; link: string; href: string };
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
    { value: 'Quem liga hoje', label: 'Cada cliente e lead ganha uma nota de prioridade, e o vendedor começa pelo topo da lista.' },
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
  terms: {
    text: 'O WhatsApp pode bloquear números que enviam mensagens em volume. Antes de contratar, leia os',
    link: 'Termos de Uso do kairos AWH',
    href: '/termos/kairos-awh/',
  },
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
    summary:
      'Nosso CRM web para indústrias e distribuidores B2B: carteira, oportunidades, funil, metas e campanhas num só lugar, integrado ao ERP. Em uso no time comercial de uma indústria de aquecimento e automação.',
    cover: {
      src: asset('/img/crm/dashboard-1000.webp'),
      alt: 'Dashboard do Kairos CRM com vendas do mês, meta e ranking da equipe',
      real: true,
    },
    link: {
      href: kairosCrm.demoUrl!,
      label: 'Testar a demonstração',
      note: 'Sem cadastro: 10 minutos com dados fictícios.',
    },
    product: kairosCrm,
  },
  {
    slug: 'kairos-awh',
    unit: 'tech',
    client: 'Produto Kairos',
    title: 'kairos AWH',
    period: '2026',
    summary:
      'Nosso painel de mensagens no WhatsApp: cada empresa conecta o próprio número, importa a planilha de contatos e monta campanhas que saem no horário comercial, no ritmo de uma pessoa e só para quem autorizou.',
    cover: {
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
    slug: 'reativacao-de-marketplaces',
    unit: 'commerce',
    before: true,
    client: 'Varejo multicanal',
    title: 'Reativação de quatro marketplaces',
    period: '2023 – 2025',
    summary:
      'Shopee, Amazon, Magalu e B2W estavam parados. Veja como o catálogo foi refeito, como o preço de cada canal foi calculado e como a operação foi ligada ao Bling.',
    metric: { value: 'R$ 2M+', label: 'faturados no primeiro ano' },
    cover: { src: asset('/img/photos/case-varejo.jpg'), alt: 'Pessoa embalando pedidos em caixas de papelão' },
  },
  {
    slug: 'loja-do-zero-ao-full',
    unit: 'commerce',
    before: true,
    client: 'Loja no Mercado Livre',
    title: 'Loja online, do zero ao Full',
    period: '2025 – atual',
    summary:
      'Como uma loja nova no Mercado Livre chegou à reputação, ao volume e ao giro exigidos pelo Full, com a margem calculada produto por produto.',
    metric: { value: '< 90 dias', label: 'até a liberação do Full' },
    cover: { src: asset('/img/pessoas/prateleira.webp'), alt: 'Caixas de produtos nas prateleiras de um galpão de envio' },
  },
  {
    slug: 'midia-paga-para-agencia',
    unit: 'commerce',
    before: true,
    client: 'Agência de marketing',
    title: 'Mídia paga para clientes de agência',
    period: '2025 – 2026',
    summary:
      'Acompanhamento diário de campanhas no Google Ads e no Meta Ads: os quatro números que importam, como ler cada um e o que ajustar.',
    cover: { src: asset('/img/photos/case-agencia.jpg'), alt: 'Notebook com gráficos de desempenho de campanhas' },
  },
];

/* ------------------------------------------------------------------ */
/* Sites                                                               */
/* ------------------------------------------------------------------ */

type Page = { src: string; width: number; height: number; alt: string };

/** Site feito pela Kairos: aparece numa moldura com a página inteira, que rola por dentro. Não tem página própria. */
export type Site = { name: string; text: string; url: string; desktop: Page; mobile: Page };

export const sites: Site[] = [
  {
    name: 'Nobre Brasil',
    text: 'Site institucional de uma indústria de resistências elétricas e sensores de temperatura de Ribeirão Preto, com WhatsApp e loja virtual a um toque.',
    url: 'https://gruponobrebrasil.com/',
    desktop: {
      src: asset('/img/cases/nobre-computador.webp'),
      width: 1400,
      height: 5387,
      alt: 'Página inicial completa do site da Nobre Brasil no computador',
    },
    mobile: {
      src: asset('/img/cases/nobre-celular.webp'),
      width: 600,
      height: 8617,
      alt: 'Página inicial completa do site da Nobre Brasil no celular',
    },
  },
  {
    name: 'Boulevard Fashion Dog',
    text: 'Site de um pet shop de Ribeirão Preto, com tabela de preços por porte, fotos dos atendimentos e um agendamento que chega pronto no WhatsApp.',
    url: 'https://luizvilarinho0.github.io/boulevard-fashion-dog/',
    desktop: {
      src: asset('/img/cases/boulevard-computador.webp'),
      width: 1300,
      height: 8418,
      alt: 'Página inicial completa do site da Boulevard Fashion Dog no computador',
    },
    mobile: {
      src: asset('/img/cases/boulevard-celular.webp'),
      width: 480,
      height: 15714,
      alt: 'Página inicial completa do site da Boulevard Fashion Dog no celular',
    },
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
  facts: [
    { term: 'Atuação', value: 'E-commerce, marketing e desenvolvimento' },
    { term: 'Canais', value: 'Mercado Livre, Shopee, Amazon e Magalu' },
    { term: 'Onde', value: 'Ribeirão Preto, SP, com atendimento em todo o Brasil' },
  ],
  // Princípios de trabalho da empresa
  principles: [
    { title: 'Dados antes de opinião', text: 'Preço, anúncio e campanha partem do que sobra em cada venda.' },
    { title: 'Automação como regra', text: 'Tarefas repetitivas viram rotinas automáticas. O tempo vai para as decisões.' },
    { title: 'Tudo no nome do cliente', text: 'As contas dos marketplaces e dos anúncios ficam no seu CNPJ. O site e o sistema feitos para você são seus.' },
    { title: 'Prazo combinado', text: 'Cada etapa tem data, o que vai ser entregue e como saber se funcionou.' },
  ],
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
    a: 'Sim. Antes da Kairos, trabalhamos em uma operação de varejo em que quatro marketplaces estavam parados. Juntos, eles passaram de R$ 2 milhões em faturamento no primeiro ano.',
  },
  {
    q: 'A verba de Ads está incluída no valor?',
    a: 'Não. A gestão das campanhas está incluída; o investimento em mídia é pago pelo cliente diretamente à plataforma e definido em conjunto no plano de ação.',
  },
  {
    q: 'Vocês cuidam de redes sociais e identidade visual?',
    a: 'Não. Fazemos os anúncios no Instagram e no Facebook, mas não a rotina de postagens nem a criação de marca. Se você já tem quem faça, trabalhamos junto.',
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
    'Tráfego pago',
    'SEO',
    'Landing page',
    'Site institucional',
    'Sistema / CRM sob medida',
    'Automação ou integração',
    'Outro',
  ],
  revenue: ['Ainda não vendo', 'Até R$ 30 mil/mês', 'R$ 30 a 100 mil/mês', 'R$ 100 a 500 mil/mês', 'Acima de R$ 500 mil/mês'],
};

/* ------------------------------------------------------------------ */
/* Fundadores e história                                               */
/* ------------------------------------------------------------------ */

/** `age`: preencher para a idade aparecer ao lado do cargo. */
type Founder = { name: string; role: string; age?: number; photo: string; alt: string; text: string; details: [term: string, value: string][] };

export const founders: Founder[] = [
  {
    name: 'Luiz Vilarinho',
    role: 'Sócio-fundador',
    photo: asset('/img/equipe/luiz.webp'),
    alt: 'Luiz Vilarinho sorrindo, de camiseta preta',
    text: 'Trabalha com e-commerce desde 2023: cadastro, preço, estoque, campanhas e pós-venda em marketplaces. Também acompanhou campanhas de Google Ads e Meta Ads em agência. Na Kairos, é quem cuida da sua operação e dos seus anúncios.',
    details: [
      ['Cuida de', 'Marketplaces, tráfego pago e sites'],
      ['Formação', 'Ciência da Computação'],
    ],
  },
  {
    name: 'Victor Hugo',
    role: 'Sócio e desenvolvedor',
    photo: asset('/img/equipe/victor.webp'),
    alt: 'Victor Hugo sorrindo, de óculos e camiseta azul',
    text: 'Desenvolve os sistemas e as automações, e responde pelo atendimento e pelo suporte de quem já é cliente. Também participa da operação das lojas, dos anúncios e dos sites. Vem do suporte técnico e do atendimento ao público.',
    details: [
      ['Cuida de', 'Desenvolvimento, automações, atendimento e suporte'],
      ['Formação', 'Ciência da Computação'],
    ],
  },
];
