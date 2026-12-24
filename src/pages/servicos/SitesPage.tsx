import { BizSwitch } from '../../components/demos/BizSwitch';
import { SiteRace } from '../../components/demos/SiteRace';
import { SalesPage } from '../../components/SalesPage';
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
      second={{ label: 'Ver planos', href: '/#planos' }}
      demo={<SiteRace />}
      demoNote="Simulação: o site pesado leva 6 segundos para abrir e o leve, menos de 1."
      steps={{
        title: 'Da primeira conversa ao site no ar.',
        items: [
          ['Conversa', 'Entendemos o que você vende, para quem e o que o site precisa trazer.'],
          ['Desenho', 'Você aprova os textos e o visual antes de o site ser construído.'],
          ['Construção', 'O site ganha velocidade, Google, WhatsApp e medição de contatos.'],
          ['No ar', 'Publicamos no seu domínio e ensinamos a atualizar o conteúdo.'],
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
      }}
    >
      <BizSwitch />
    </SalesPage>
  );
}
