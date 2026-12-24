import { NightShift } from '../../components/demos/NightShift';
import { SheetToSystem } from '../../components/demos/SheetToSystem';
import { ArrowIcon } from '../../components/Icons';
import { caseUrl } from '../../components/Results';
import { foto, fotoTopo, SalesPage } from '../../components/SalesPage';
import { serviceData } from './shared';

const PRODUTOS = [
  { nome: 'Kairos CRM', texto: 'Lê as vendas do ERP e mostra à equipe quem ligar primeiro. Dá para testar agora, sem cadastro.', slug: 'kairos-crm', link: 'Conhecer o CRM' },
  { nome: 'kairos AWH', texto: 'Avisa a sua lista de clientes pelo WhatsApp, uma mensagem por pessoa, no horário comercial.', slug: 'kairos-awh', link: 'Conhecer o AWH' },
];

/** Serviço "Sistemas, CRM e automação": a planilha que vira sistema e a noite de trabalho automático. */
export function SistemasPage() {
  const { service, ...d } = serviceData('sistemas-crm-e-automacao');
  return (
    <SalesPage
      {...d}
      brand={service.title}
      headline={['Você cresceu.', 'A planilha, não.']}
      lead="Criamos o sistema que a sua equipe usa todo dia: clientes, vendas, orçamentos e relatórios no mesmo lugar, do jeito que você já trabalha."
      photo={fotoTopo('anota-tudo', 'Mulher pensativa diante do notebook, anotando à mão em um caderno')}
      second={{ label: 'Ver planos', href: '/#planos' }}
      demo={<SheetToSystem />}
      demoNote="Empresas e valores de exemplo."
      steps={{
        title: 'Seu sistema entra em uso por partes.',
        items: [
          ['Levantamento', 'Conversamos com quem faz o trabalho e entendemos como ele é hoje.', foto('equipe-ouve', 'Equipe atenta em uma reunião')],
          ['Protótipo', 'Você navega pelas telas e aprova antes de tudo ser construído.', foto('quadro', 'Homem explica um plano em um quadro com papéis coloridos')],
          ['Entrega por etapa', 'A equipe começa a usar uma parte enquanto fazemos a próxima.', foto('mostra-tela', 'Mão aponta para a tela de um notebook')],
          ['Suporte', 'Passamos os dados antigos, treinamos a equipe e seguimos melhorando.', foto('suporte', 'Atendente sorri, com fone de ouvido')],
        ],
      }}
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
      <NightShift />
      <section className="proof" aria-labelledby="proof-title">
        <div className="container">
          <h2 id="proof-title" className="story-title reveal">
            Dois sistemas nossos que você pode ver.
          </h2>
          <div className="proof-grid">
            {PRODUTOS.map((p) => (
              <a key={p.slug} className="proof-card proof-card--name reveal" href={caseUrl(p.slug)}>
                <strong>{p.nome}</strong>
                <span>{p.texto}</span>
                <b>
                  {p.link} <ArrowIcon size={18} />
                </b>
              </a>
            ))}
          </div>
        </div>
      </section>
    </SalesPage>
  );
}
