// Política de Privacidade e termos de uso.
//
// [[assim]] marca o que falta preencher ou confirmar. Enquanto um texto tiver alguma marca, a página dele
// aparece como rascunho, com o trecho destacado, e fica fora do Google. Confirmou? Tire os colchetes.
// Links no meio do texto: [palavra](/endereco/).
import { trackersOf, trackingOn } from '../lib/tracking';
import { company, WHATSAPP_DISPLAY } from './content';

export type LegalBlock = string | { list: string[] };
export type LegalSection = { id: string; title: string; body: LegalBlock[] };
export type LegalDoc = {
  slug: string;
  path: string;
  title: string;
  /** Nome curto, usado nos links do rodapé. */
  label: string;
  description: string;
  updated: string;
  /** O essencial, em poucas linhas, antes do texto completo. */
  summary: string[];
  sections: LegalSection[];
};

const local = company.address || company.city.replace(' · ', ' (') + ')';
const quemSomos = `Kairos, nome usado por ${company.legalName}, CNPJ ${company.cnpj}, em ${local}`;
const contato = `E-mail: [${company.email}](mailto:${company.email}). WhatsApp: ${WHATSAPP_DISPLAY}.`;
const UPDATED = '24 de dezembro de 2026';

/** O texto de medição acompanha as contas ligadas no build (src/lib/tracking.ts): nunca diz o que o site não faz. */
const comMedicao = (blocks: string[]) => (trackingOn ? blocks : []);

const privacidade: LegalDoc = {
  slug: 'privacidade',
  path: '/privacidade/',
  title: 'Política de Privacidade',
  label: 'Privacidade',
  description: 'Quais dados o site da Kairos recebe, para que servem, por quanto tempo ficam guardados e como pedir acesso ou exclusão.',
  updated: '29 de dezembro de 2026',
  summary: [
    trackingOn
      ? 'O site só usa cookies de medição se você aceitar. Se recusar, ele funciona igual.'
      : 'O site não usa cookies nem ferramentas de rastreio.',
    'O formulário não guarda nada no site: ele abre uma mensagem pronta no seu WhatsApp, e você decide se envia.',
    'Você pode pedir para ver, corrigir ou apagar seus dados quando quiser.',
  ],
  sections: [
    {
      id: 'quem-somos',
      title: 'Quem cuida dos seus dados',
      body: [
        `Este site é da ${quemSomos}. Para os dados tratados aqui, a Kairos é a controladora, ou seja, quem decide para que eles são usados.`,
        `Este é também o canal para qualquer assunto de privacidade. ${contato}`,
      ],
    },
    {
      id: 'dados',
      title: 'Quais dados recebemos',
      body: [
        'Você pode ler o site inteiro sem se identificar. Recebemos dados nestas situações:',
        {
          list: [
            'Formulário de contato: nome, empresa, serviço de interesse, faixa de faturamento e o que você escrever. O site monta a mensagem e abre o WhatsApp. Só recebemos se você enviar.',
            'Origem do anúncio: se você chegou por um anúncio nosso, a mensagem pronta do WhatsApp termina com o nome dele. Você pode apagar essa linha antes de enviar.',
            ...comMedicao([
              'Medição de visitas, só se você aceitar: páginas vistas, cliques nos botões de contato, tipo de aparelho e navegador, região aproximada e o anúncio que trouxe você. Não enviamos seu nome, seu telefone nem o que você escreve.',
            ]),
            'Conversa por WhatsApp ou e-mail: seu número ou endereço, seu nome e o conteúdo da conversa.',
            'Registros técnicos: a empresa que hospeda o site registra dados da visita, como endereço IP, data e hora e tipo de navegador, para entregar as páginas e se proteger de ataques.',
          ],
        },
        'Não envie senhas, dados bancários ou documentos por esses canais.',
      ],
    },
    {
      id: 'uso',
      title: 'Para que usamos',
      body: [
        {
          list: [
            'Responder ao seu contato, montar uma proposta e tratar do contrato. Base na lei: providências antes de um contrato, a seu pedido, e o cumprimento dele.',
            'Manter o site no ar e seguro, e saber qual anúncio gerou um contato que você decidiu fazer. Base na lei: legítimo interesse.',
            ...comMedicao(['Medir quais anúncios e páginas trazem contato e mostrar anúncios nossos a quem visitou o site. Base na lei: o seu consentimento.']),
            'Cumprir obrigações legais, como as fiscais, quando houver contratação.',
          ],
        },
        'Não vendemos seus dados e não colocamos seu contato em listas de divulgação sem você autorizar.',
      ],
    },
    {
      id: 'cookies',
      title: 'Cookies e rastreio',
      body: [
        ...(trackingOn
          ? [
              `Na primeira visita, o site pergunta se pode medir. Só depois do "Aceitar" ele carrega as ferramentas ${trackersOf}, que gravam cookies no seu navegador para contar visitas e contatos e para reconhecer de qual anúncio você veio. Antes disso, ou se você recusar, nada delas é carregado.`,
              'Para lembrar da sua resposta, o site guarda no seu navegador só um "sim" ou um "não".',
              'Para mudar de ideia, clique em Cookies, no fim de qualquer página. Se você recusar depois de ter aceitado, os cookies de medição deste site são apagados. Você também pode apagá-los nas configurações do navegador.',
            ]
          : [
              'Hoje o site não grava cookies, não usa ferramentas de estatística de visitas nem de anúncios e não carrega nada de outras empresas nas páginas. Por isso não há aviso de cookies.',
              'Se isso mudar, esta política será atualizada antes. Cookies que não sejam necessários para o site funcionar só serão usados se você aceitar.',
            ]),
        'Alguns links levam a serviços de terceiros, como WhatsApp, Instagram, LinkedIn, GitHub e YouTube. Lá valem as regras de privacidade de cada um.',
      ],
    },
    {
      id: 'compartilhamento',
      title: 'Com quem os dados são compartilhados',
      body: [
        'Só com quem é necessário para o serviço funcionar:',
        {
          list: [
            'Render, que hospeda o site, e Cloudflare, que faz a entrega das páginas.',
            'WhatsApp e o provedor de e-mail, quando você fala conosco por eles.',
            ...comMedicao([`As ferramentas de medição e de anúncios ${trackersOf}, só se você aceitar.`]),
            'Autoridades, quando a lei obrigar.',
          ],
        },
        'Essas empresas podem guardar dados fora do Brasil, inclusive nos Estados Unidos.',
      ],
    },
    {
      id: 'prazo',
      title: 'Por quanto tempo guardamos',
      body: [
        'Conversas que não viram contrato: até 12 meses depois do último contato. Dados de clientes: enquanto durar o contrato e, depois, pelo prazo que a lei exigir. Terminado o prazo, apagamos.',
      ],
    },
    {
      id: 'direitos',
      title: 'Seus direitos',
      body: [
        'A Lei Geral de Proteção de Dados (LGPD) garante que você possa:',
        {
          list: [
            'saber se temos dados seus e receber uma cópia;',
            'corrigir o que estiver errado ou desatualizado;',
            'pedir que sejam apagados, bloqueados ou levados a outro fornecedor;',
            'saber com quem foram compartilhados;',
            'retirar uma autorização que tenha dado ou se opor a um uso.',
          ],
        },
        `Escreva para [${company.email}](mailto:${company.email}). Podemos pedir uma confirmação simples de que você é o dono dos dados. Respondemos em até 15 dias. Se não ficar satisfeito, você pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).`,
      ],
    },
    {
      id: 'produtos',
      title: 'Se você recebeu mensagem de uma empresa que usa nossas ferramentas',
      body: [
        'O kairos AWH e o Kairos CRM são usados por outras empresas para falar com os clientes delas. Nesse caso, quem decide sobre os seus dados é a empresa que enviou a mensagem, e o pedido deve ser feito a ela.',
        'Para parar de receber mensagens enviadas pelo kairos AWH, responda SAIR na própria conversa. Se você escrever para nós, encaminhamos o pedido à empresa responsável.',
      ],
    },
    {
      id: 'seguranca',
      title: 'Segurança',
      body: [
        'O site funciona com conexão protegida e não tem banco de dados com informações de visitantes. Nenhum sistema é totalmente livre de falhas. Se houver um incidente que possa causar risco relevante a você, avisaremos você e a ANPD, como a lei determina.',
      ],
    },
    {
      id: 'mudancas',
      title: 'Mudanças nesta política',
      body: ['Quando este texto mudar, a data no topo da página muda junto.'],
    },
  ],
};

const termos: LegalDoc = {
  slug: 'termos',
  path: '/termos/',
  title: 'Termos de Uso do site',
  label: 'Termos de uso',
  description: 'As regras de uso do site da Kairos: conteúdo, simulações, preços, links e responsabilidades.',
  updated: UPDATED,
  summary: [
    'Estes termos valem só para o site. Cada ferramenta e cada serviço tem as próprias regras.',
    'As contas e simulações do site são exemplos, não promessas de resultado.',
    'Preços publicados valem até serem alterados. O que vale para você é a proposta que aceitar.',
  ],
  sections: [
    {
      id: 'quem-somos',
      title: 'De quem é este site',
      body: [`O site é da ${quemSomos}. ${contato}`],
    },
    {
      id: 'para-que-serve',
      title: 'Para que serve',
      body: [
        'O site apresenta os serviços e as ferramentas da Kairos e serve de canal de contato. Ele não faz vendas: a contratação acontece depois, por proposta ou contrato aceito pelas duas partes.',
        'O kairos AWH tem [termos próprios](/termos/kairos-awh/). O Kairos CRM e os serviços seguem o que estiver no contrato de cada cliente.',
      ],
    },
    {
      id: 'simulacoes',
      title: 'Calculadoras, simulações e resultados',
      body: [
        'As calculadoras e demonstrações usam valores de exemplo ou os que você digitar. Servem para dar uma ideia e não substituem uma análise da sua operação, nem orientação contábil ou fiscal.',
        'Os resultados mostrados em trabalhos anteriores dizem respeito àqueles casos. Não garantimos que se repitam.',
        'As telas das ferramentas usam empresas e pessoas fictícias. As fotos de pessoas são de bancos de imagens e não mostram clientes da Kairos.',
      ],
    },
    {
      id: 'precos',
      title: 'Preços e planos',
      body: [
        'Preços e condições publicados podem mudar sem aviso para novas contratações. Quem já contratou segue o que foi combinado na proposta ou no contrato.',
      ],
    },
    {
      id: 'demonstracao',
      title: 'Demonstração do Kairos CRM',
      body: [
        'A demonstração é pública e serve só para teste. Não coloque nela dados reais de clientes, documentos ou senhas que você usa em outro lugar. O que for digitado pode ser visto por outros visitantes e apagado a qualquer momento.',
      ],
    },
    {
      id: 'uso-correto',
      title: 'O que não é permitido',
      body: [
        {
          list: [
            'tentar invadir, sobrecarregar ou atrapalhar o funcionamento do site ou da demonstração;',
            'copiar o site, os textos, a marca ou as telas para se passar pela Kairos ou vender como seu;',
            'usar os canais de contato para enviar golpes, vírus ou propaganda.',
          ],
        },
      ],
    },
    {
      id: 'marcas',
      title: 'Marcas e conteúdo',
      body: [
        'O nome Kairos, a marca, os textos e as telas das ferramentas são da Kairos. Mercado Livre, Shopee, Amazon, Magalu, Americanas, WhatsApp e outras marcas citadas são dos respectivos donos. Elas aparecem para indicar onde trabalhamos, sem significar parceria ou aprovação.',
      ],
    },
    {
      id: 'responsabilidade',
      title: 'Responsabilidade',
      body: [
        'Cuidamos para que o site fique no ar e com informações corretas, mas ele pode ter erros ou ficar fora do ar. Não respondemos pelo conteúdo de sites de terceiros para onde os links levam. Nada aqui retira direitos que a lei garante a você.',
      ],
    },
    {
      id: 'dados',
      title: 'Seus dados',
      body: ['O uso de dados pessoais está explicado na [Política de Privacidade](/privacidade/).'],
    },
    {
      id: 'lei',
      title: 'Mudanças, lei e foro',
      body: [
        'Estes termos podem ser atualizados, e a data no topo mostra a versão atual. Vale a lei brasileira. Conflitos que não se resolverem na conversa ficam com o foro de Ribeirão Preto (SP), salvo quando a lei garantir outro ao consumidor.',
      ],
    },
  ],
};

const awh: LegalDoc = {
  slug: 'kairos-awh',
  path: '/termos/kairos-awh/',
  title: 'Termos de Uso do kairos AWH',
  label: 'Termos do AWH',
  description: 'Regras de uso do kairos AWH: risco de bloqueio do número no WhatsApp, autorização dos contatos, dados pessoais, planos e cancelamento.',
  updated: UPDATED,
  summary: [
    'Seu número pode ser bloqueado pelo WhatsApp, temporariamente ou para sempre. As proteções do painel diminuem o risco, mas não o eliminam.',
    'O kairos AWH não é um produto do WhatsApp nem da Meta e não usa a conexão oficial deles.',
    'Só envie para quem autorizou receber. A lista de contatos e o conteúdo são responsabilidade da sua empresa.',
    'Não use um número que sua empresa não possa perder.',
  ],
  sections: [
    {
      id: 'partes',
      title: 'Quem são as partes e quando isto vale',
      body: [
        `O kairos AWH é fornecido pela ${quemSomos}. "Cliente" é a empresa que contrata, e "contatos" são as pessoas que recebem as mensagens.`,
        'Estes termos valem a partir do aceite do cliente, na proposta, no contrato ou no próprio painel. Quem aceita declara que pode responder pela empresa. Se o contrato assinado disser algo diferente, vale o contrato.',
      ],
    },
    {
      id: 'o-que-faz',
      title: 'O que o kairos AWH faz',
      body: [
        'É um painel que envia mensagens de campanha pelo WhatsApp do próprio cliente, no horário e no ritmo definidos, e registra o que foi enviado. O cliente fornece o número, a lista de contatos e as mensagens.',
      ],
    },
    {
      id: 'bloqueio',
      title: 'Risco de bloqueio do número',
      body: [
        'O kairos AWH se conecta ao WhatsApp por um meio que não é oficial. O WhatsApp não autoriza esse tipo de conexão nem o envio automático ou em massa, e pode bloquear números que façam isso. O cliente contrata sabendo disso.',
        {
          list: [
            'O bloqueio pode acontecer a qualquer momento, com qualquer volume, mesmo seguindo todas as recomendações.',
            'Pode ser temporário ou definitivo e pode causar a perda das conversas, dos grupos e do contato com clientes por aquele número.',
            'Limites, pausas, horário comercial e aquecimento do número diminuem o risco. Nenhum deles é garantia.',
            'O risco cresce com número novo, volume alto, lista comprada ou antiga e pessoas que denunciam a mensagem.',
            'Quem decide sobre o bloqueio e o desbloqueio é o WhatsApp. A Kairos não consegue reverter.',
          ],
        },
        'Recomendamos usar um número separado do principal da empresa e guardar cópia das conversas importantes.',
        'O WhatsApp também pode mudar o funcionamento dele e interromper a conexão. Nesse caso, a Kairos tentará restabelecer o serviço. Se ele ficar parado por mais de 7 dias seguidos por esse motivo, o cliente pode cancelar sem multa e receber de volta o valor proporcional aos dias não usados.',
      ],
    },
    {
      id: 'autorizacao',
      title: 'Só para quem autorizou',
      body: [
        'O cliente se compromete a:',
        {
          list: [
            'enviar apenas para pessoas que autorizaram receber mensagens da empresa e guardar a prova dessa autorização;',
            'marcar como autorizado no painel somente quem de fato autorizou;',
            'não usar listas compradas, alugadas, copiadas da internet ou de outra empresa;',
            'deixar claro na mensagem quem está enviando;',
            'respeitar todo pedido para parar, venha por onde vier.',
          ],
        },
        'O painel só envia para contatos marcados como autorizados, mas não tem como saber se a autorização é verdadeira. Quem responde apenas SAIR, PARAR, STOP, CANCELAR ou DESCADASTRAR é retirado automaticamente dos próximos envios. Pedidos feitos com outras palavras precisam ser registrados pelo cliente no painel.',
      ],
    },
    {
      id: 'proibido',
      title: 'O que não pode ser enviado',
      body: [
        {
          list: [
            'golpes, promessas enganosas ou mensagens em nome de outra pessoa ou empresa;',
            'conteúdo ilegal, ofensivo, discriminatório, sexual ou que envolva menores de idade de forma indevida;',
            'jogos de azar, produtos proibidos ou que exijam licença que o cliente não tenha;',
            'cobrança com ameaça ou exposição da pessoa;',
            'dados sensíveis, como informações de saúde, religião ou opinião política.',
          ],
        },
        'Também não é permitido tentar burlar os limites do painel, usar o serviço para prejudicar terceiros ou revender o acesso sem autorização da Kairos.',
      ],
    },
    {
      id: 'dados',
      title: 'Dados dos contatos (LGPD)',
      body: [
        'Os contatos são do cliente. Na Lei Geral de Proteção de Dados, o cliente é o controlador, quem decide por que e para quem enviar. A Kairos é a operadora e trata os dados somente para prestar o serviço, seguindo as instruções do cliente. A Kairos não usa essas listas para fins próprios, não vende e não repassa.',
        {
          list: [
            'O que fica guardado: nome, telefone, etiquetas e outros campos da lista, registro da autorização, histórico de envios, pedidos de saída, arquivos das campanhas e a conexão do WhatsApp. Da equipe do cliente, os dados de acesso ao painel, como e-mail e registro de entradas.',
            'Respostas dos contatos: o painel verifica as mensagens de texto que chegam para encontrar pedidos de saída. Ele não guarda as conversas, só o pedido.',
            'Pedidos das pessoas: o painel permite localizar e apagar os dados de alguém pelo telefone. O número de quem pediu para sair continua numa lista à parte, para que não volte a receber.',
            'Prazos: o histórico de envios fica guardado por 12 meses e o registro de entradas no painel por 6 meses. Os contatos ficam até o cliente apagar ou o contrato terminar.',
            'Fornecedores: os dados ficam em servidor de uma empresa de hospedagem contratada pela Kairos. O cliente pode pedir o nome dela e autoriza essa contratação.',
            'Suporte: a equipe da Kairos pode abrir o painel do cliente para configurar ou resolver problemas. Essa entrada fica registrada.',
            'Ligação com o Kairos CRM, quando contratada: contatos e registros de envio passam entre as duas ferramentas.',
          ],
        },
        'Se houver um incidente de segurança com dados do cliente, a Kairos avisa o cliente em até 2 dias úteis depois de confirmar o ocorrido, com o que se sabe até ali. Cabe ao cliente, com nossa ajuda, avisar a ANPD e as pessoas afetadas quando a lei exigir.',
      ],
    },
    {
      id: 'acesso',
      title: 'Acesso ao painel',
      body: [
        'O login é pessoal. O cliente cuida das senhas, escolhe quem da equipe entra e avisa a Kairos se suspeitar de uso indevido. O painel usa um cookie necessário para manter a pessoa conectada, sem finalidade de anúncio.',
      ],
    },
    {
      id: 'planos',
      title: 'Planos, pagamento e limites',
      body: [
        {
          list: [
            'Preço, limite de envios, número de acessos e taxa de implantação são os do plano contratado.',
            'Conta como envio cada contato que recebeu uma campanha, mesmo que ela tenha várias mensagens. O limite volta ao início no dia 1º de cada mês e o que sobra não acumula.',
            'Ao atingir o limite, os envios param. Nada é cobrado a mais sem o cliente pedir.',
            'Atraso de mais de 10 dias no pagamento permite suspender os envios até a regularização.',
            'Reajustes seguem o IPCA, uma vez por ano, com aviso de 30 dias.',
          ],
        },
      ],
    },
    {
      id: 'cancelamento',
      title: 'Cancelamento e fim do uso',
      body: [
        {
          list: [
            'No plano mensal, o cliente pode cancelar quando quiser. O acesso vai até o fim do período pago.',
            'No plano anual, o cancelamento antes do prazo devolve os meses não usados, descontados o valor da implantação e a diferença para o preço mensal nos meses usados.',
            'O bloqueio do número pelo WhatsApp não devolve valores já pagos. O cliente pode conectar outro número ou cancelar pelas regras acima.',
            'A Kairos pode suspender na hora quem descumprir as regras de autorização ou de conteúdo, avisando o motivo.',
            'Depois do fim, o cliente tem 30 dias para baixar seus dados. Passado esse prazo eles são apagados, e as cópias de segurança são eliminadas em até 60 dias. Fica apenas o que a lei mandar guardar.',
          ],
        },
      ],
    },
    {
      id: 'responsabilidade',
      title: 'Responsabilidade de cada um',
      body: [
        'O cliente responde pela lista, pelas autorizações, pelo conteúdo e pelo uso feito com seus acessos. Se a Kairos for cobrada por um terceiro por causa disso, o cliente assume a defesa e os custos.',
        'A Kairos responde por manter o painel funcionando com o cuidado esperado, proteger os dados que guarda e corrigir falhas da ferramenta. Não responde por decisões do WhatsApp, falhas de internet ou do aparelho do cliente, nem pelo resultado comercial das campanhas.',
        'Dentro do que a lei permite, a responsabilidade total da Kairos fica limitada ao valor pago pelo cliente nos últimos 12 meses. Esse limite não vale para dano causado de propósito nem para os casos em que a lei não permite limitar.',
      ],
    },
    {
      id: 'final',
      title: 'Mudanças, lei e contato',
      body: [
        'Mudanças importantes nestes termos serão avisadas com 30 dias de antecedência. Quem não concordar pode cancelar sem multa antes de elas valerem.',
        `Vale a lei brasileira, com foro em Ribeirão Preto (SP). ${contato}`,
        'Veja também a [Política de Privacidade](/privacidade/) e os [Termos de Uso do site](/termos/).',
      ],
    },
  ],
};

export const legalDocs: LegalDoc[] = [privacidade, termos, awh];

/** Ainda falta preencher ou confirmar alguma coisa? */
export const isDraft = (doc: LegalDoc): boolean => JSON.stringify(doc).includes('[[');
