import { CaseFacts, CaseList, CaseTable, Topic } from '../../components/CaseStudy';
import { foto, fotoTopo, SalesPage } from '../../components/SalesPage';
import { asset } from '../../data/content';
import { serviceData } from './shared';

const CAMADAS: [titulo: string, itens: string[]][] = [
  ['Entram', ['ERP', 'Planilhas antigas', 'Marketplaces', 'Formulários do site']],
  ['No servidor', ['Regras do negócio', 'Permissões de acesso', 'Banco de dados']],
  ['Saem', ['Telas da equipe', 'Relatórios', 'Avisos']],
];

/** Serviço "Sistemas, CRM e automação": o que é cada coisa, como um sistema é montado e o que pode rodar sozinho. */
export function SistemasPage() {
  const { service, ...d } = serviceData('sistemas-crm-e-automacao');
  return (
    <SalesPage
      {...d}
      brand={service.title}
      headline={['Você cresceu.', 'A planilha, não.']}
      lead="Desenvolvemos o sistema que a sua equipe usa todo dia: clientes, vendas, orçamentos e relatórios em um banco de dados só, com as regras da sua empresa."
      photo={fotoTopo('anota-tudo', 'Mulher pensativa diante do notebook, anotando à mão em um caderno')}
      second={{ label: 'Ver planos', href: '/servicos/#planos' }}
      demo={
        <CaseFacts
          items={[
            ['Onde roda', 'No navegador, no computador e no celular'],
            ['Dados', 'Banco relacional, com cópia de segurança'],
            ['Liga com', 'ERP, marketplaces e Google'],
            ['Prazo', 'De 6 a 12 semanas, com entregas a cada 2'],
          ]}
        />
      }
      faq={[
        { q: 'Conversa com o ERP que eu já uso?', a: 'Na maioria dos casos, sim. No levantamento, conferimos como o seu ERP entrega os dados e dizemos o que dá para ligar.' },
        { q: 'O que acontece com as minhas planilhas?', a: 'Os dados delas vão para o sistema. Antes, conferimos o que está repetido ou incompleto.' },
        { q: 'Cada pessoa vê só o que precisa?', a: 'Sim. Cada perfil tem as próprias telas, e o sistema registra quem fez o quê.' },
        { q: 'Como é o pagamento?', a: 'Metade na aprovação e metade na entrega, ou parcelado em até 6 vezes.' },
      ]}
      offer={{
        title: 'Qual planilha você quer aposentar?',
        text: 'Mostre como o trabalho é feito hoje. Nós dizemos o que um sistema resolve, em quantas etapas e por quanto.',
        note: 'A primeira conversa é gratuita.',
        photo: foto('equipe-feliz', 'Mulher sorri à mesa de trabalho', '30%'),
      }}
    >
      <Topic id="sistema" title="O que é um sistema">
        <p>
          É um programa feito para o processo da sua empresa, que a equipe abre no navegador. No lugar de várias planilhas, existe{' '}
          <b>um banco de dados</b>: cada cliente, pedido ou orçamento é cadastrado uma vez, e todas as telas leem o mesmo registro.
        </p>
        <p>Costuma valer a pena quando aparece um destes sinais:</p>
        <CaseList
          items={[
            ['Digitação repetida', 'O mesmo dado é copiado para mais de uma planilha.'],
            ['Números que não batem', 'Duas pessoas têm versões diferentes do mesmo relatório.'],
            ['Dependência de uma pessoa', 'Só quem montou a planilha sabe mexer nela.'],
            ['Falta de histórico', 'Ninguém sabe quem mudou um valor, nem quando.'],
          ]}
        />
      </Topic>

      <Topic id="crm" title="O que é um CRM">
        <p>
          CRM é a sigla em inglês para <b>gestão do relacionamento com o cliente</b>. É o sistema da área comercial: guarda o cadastro, o
          histórico de compras e de conversas, os orçamentos abertos e a próxima tarefa de cada vendedor.
        </p>
        <p>
          A venda é organizada em um funil, com etapas como contato, orçamento, negociação e fechamento. Assim dá para ver quanto está em
          negociação, em que etapa os clientes param e quem ficou sem retorno.
        </p>
        <figure className="topic-shot">
          <img
            src={asset('/img/crm/oportunidades.webp')}
            srcSet={`${asset('/img/crm/oportunidades-1000.webp')} 1000w, ${asset('/img/crm/oportunidades.webp')} 2000w`}
            sizes="(max-width: 960px) 92vw, 60vw"
            alt="Tela do Kairos CRM com a lista de clientes em ordem de prioridade"
            width={2000}
            height={1250}
            loading="lazy"
            decoding="async"
          />
          <figcaption>Tela do Kairos CRM, o nosso sistema próprio, com dados de uma empresa fictícia.</figcaption>
        </figure>
      </Topic>

      <Topic id="automacao" title="O que é uma automação">
        <p>
          É uma rotina que o computador executa sozinho. Toda automação tem três partes: um <b>gatilho</b>, que pode ser um horário ou um
          acontecimento; uma <b>ação</b>; e um <b>registro</b> do que foi feito, para conferir depois. Funciona bem em tarefa repetida, com
          regra clara.
        </p>
        <CaseTable
          caption="Exemplos de rotinas"
          head={['Gatilho', 'O que o sistema faz', 'O que a equipe vê']}
          rows={[
            ['Todo dia, às 6h', 'Lê no ERP as vendas e as notas novas e atualiza o cadastro', 'Dados do dia anterior prontos ao abrir a tela'],
            ['Cliente há 60 dias sem comprar', 'Recalcula a nota de prioridade', 'O nome sobe na lista de quem ligar primeiro'],
            ['Estoque abaixo do mínimo', 'Compara o saldo com a venda média', 'Aviso para quem compra, com a quantidade sugerida'],
            ['Primeiro dia útil do mês', 'Soma vendas, margem e metas', 'Relatório pronto, por vendedor e para a equipe'],
          ]}
          note="São exemplos. As rotinas do seu sistema saem do levantamento."
        />
      </Topic>

      <Topic id="arquitetura" title="Como um sistema é montado">
        <p>
          Quem usa vê só as telas. Por trás delas, o servidor recebe os dados, aplica as regras da empresa, confere se a pessoa tem permissão
          e grava tudo no banco.
        </p>
        <div className="arch">
          {CAMADAS.map(([titulo, itens]) => (
            <section key={titulo} aria-label={titulo}>
              <h3>{titulo}</h3>
              <ul>
                {itens.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <CaseList
          items={[
            ['Interface', 'As telas que abrem no navegador. São desenhadas a partir da tarefa de cada função, e se adaptam ao celular.'],
            ['API', 'A porta de entrada do servidor. Toda consulta e toda gravação passam por ela, e é onde ficam as regras.'],
            ['Banco de dados', 'Relacional: cliente, pedido e produto são registros ligados entre si, sem cópia.'],
            ['Integração', 'A ligação com outros programas. Pode ser direta, quando eles oferecem uma API, ou por arquivo, quando não oferecem.'],
          ]}
        />
      </Topic>

      <Topic id="seguranca" title="Segurança dos dados">
        <CaseList
          items={[
            ['Perfis de acesso', 'Vendedor, gestor e financeiro têm telas e permissões próprias.'],
            ['Registro de ações', 'Cada mudança importante guarda quem fez e quando.'],
            ['Cópia de segurança', 'Feita de forma automática e conferida, porque cópia que ninguém testou não é garantia.'],
            ['Conexão e senhas protegidas', 'O tráfego é cifrado (HTTPS), e a senha nunca fica guardada em texto aberto.'],
            ['LGPD', 'O sistema pede só os dados pessoais necessários e permite corrigir ou apagar um cadastro.'],
            ['O sistema é seu', 'O código-fonte é entregue no seu repositório, e os dados são da sua empresa.'],
          ]}
        />
      </Topic>

      <Topic id="etapas" title="Como o projeto anda">
        <CaseTable
          caption="Do levantamento ao suporte"
          head={['Etapa', 'O que fazemos', 'O que você recebe']}
          rows={[
            ['Levantamento', 'Conversamos com quem faz o trabalho e mapeamos o processo, os dados e as regras', 'Lista de requisitos, etapas e preço'],
            ['Protótipo', 'Montamos as telas navegáveis, ainda sem programar', 'Aprovação antes da construção'],
            ['Construção', 'Programamos em ciclos de 2 semanas', 'Uma parte funcionando ao fim de cada ciclo'],
            ['Migração e treinamento', 'Limpamos e importamos os dados antigos', 'Equipe usando o sistema com o histórico dentro'],
            ['Suporte', 'Acompanhamos o uso, corrigimos e melhoramos', 'Ajustes do uso real e, se quiser, o plano mensal de sustentação'],
          ]}
        />
      </Topic>
    </SalesPage>
  );
}
