import { BizSwitch } from '../../components/demos/BizSwitch';
import { SiteRace } from '../../components/demos/SiteRace';
import { foto, fotoTopo, SalesPage } from '../../components/SalesPage';
import { SiteShowcase } from '../../components/SiteFrame';
import { sites } from '../../data/content';
import { serviceData } from './shared';

/** Serviço "Sites e landing pages": a corrida entre um site pesado e um leve. */
export function SitesPage() {
  const { service, ...d } = serviceData('sites-e-landing-pages');
  return (
    <SalesPage
      {...d}
      brand={service.title}
      headline={['Site lento', 'perde cliente.']}
      lead="Fazemos sites e páginas de venda sob medida: abrem rápido, saem prontos para o Google e levam o visitante até o seu WhatsApp."
      photo={fotoTopo('espera-site', 'Mulher impaciente, com a mão na cabeça, olhando para o celular')}
      second={{ label: 'Ver planos', href: '/servicos/#planos' }}
      demo={<SiteRace />}
      demoNote="Simulação: o site pesado leva 6 segundos para abrir e o leve, menos de 1."
      steps={{
        title: 'Da primeira conversa ao site no ar.',
        items: [
          ['Conversa', 'Entendemos o que você vende, para quem e o que o site precisa trazer.', foto('conversa', 'Duas pessoas apertam as mãos em uma conversa')],
          ['Desenho', 'Você aprova os textos e o visual antes de o site ser construído.', foto('desenho', 'Pessoa desenha as telas de um site no papel')],
          ['Construção', 'O site ganha velocidade, Google, WhatsApp e medição de contatos.', foto('construcao', 'Mulher programando no notebook')],
          ['No ar', 'Publicamos no seu domínio e ensinamos a atualizar o conteúdo.', foto('site-no-ar', 'Homem sorri olhando para o celular')],
        ],
      }}
      faq={[
        { q: 'Em quanto tempo fica pronto?', a: 'Uma página de venda leva de 10 a 15 dias úteis. Um site institucional, com até 8 páginas, leva de 20 a 30 dias úteis.' },
        { q: 'O site fica no meu nome?', a: 'Sim. O domínio e a hospedagem são contratados no nome da sua empresa, e o código do site é seu.' },
        { q: 'Vocês escrevem os textos?', a: 'Escrevemos com você. Partimos do que você já tem, e os textos são aprovados antes da construção.' },
        { q: 'Como é o pagamento?', a: 'Metade na aprovação e metade na entrega, ou parcelado em até 6 vezes.' },
      ]}
      offer={{
        title: 'Seu próximo cliente está procurando agora.',
        text: 'Conte o que você vende e receba uma proposta com o que o site precisa ter, o prazo e o valor.',
        note: 'A primeira conversa é gratuita.',
        photo: foto('cliente-achou', 'Mulher sorri ao olhar para o celular, na mesa de casa'),
      }}
    >
      <section className="proof" aria-labelledby="feito-title">
        <div className="container">
          <h2 id="feito-title" className="story-title reveal">
            Sites feitos por nós, por inteiro.
          </h2>
          <SiteShowcase items={sites} />
        </div>
      </section>
      <BizSwitch />
    </SalesPage>
  );
}
