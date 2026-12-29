import { AdsMetrics, AdsReading } from '../../components/CaseStudy';
import { foto, fotoTopo, SalesPage } from '../../components/SalesPage';
import { serviceData } from './shared';

/** Serviço "Tráfego pago": os números que dizem se o anúncio se paga. */
export function TrafegoPage() {
  const { service, ...d } = serviceData('trafego-pago');
  return (
    <SalesPage
      {...d}
      brand={service.title}
      headline={['Anúncio bom', 'se paga.']}
      lead="Cuidamos dos seus anúncios no Google, no Instagram e no Facebook, e mostramos quanto entrou de verba e quanto voltou em venda ou contato."
      photo={fotoTopo('resultado-bom', 'Mulher sorri diante do notebook em uma reunião')}
      second={{ label: 'Quanto investir?', href: '/blog/quanto-investir-em-trafego-pago/' }}
      steps={{
        title: 'Primeiro medir, depois anunciar.',
        items: [
          ['Medição', 'Deixamos o site pronto para contar cada venda e cada contato.', foto('grafico', 'Gráfico de resultados em um notebook')],
          ['Campanha', 'Definimos com você o público, a oferta, a verba e onde anunciar.', foto('plano', 'Pessoas planejam juntas à mesa')],
          ['Ajuste', 'O que não traz resultado sai. O que traz ganha mais verba.', foto('tela-vendas', 'Tela com números de vendas')],
          ['Relatório', 'Você vê quanto investiu, o que voltou e o próximo passo.', foto('relatorio', 'Reunião com gráficos impressos sobre a mesa')],
        ],
      }}
      faq={[
        { q: 'A verba dos anúncios está incluída?', a: 'Não. Você paga a verba direto ao Google ou à Meta, na conta da sua empresa. O nosso valor é pela gestão.' },
        { q: 'Preciso ter site?', a: 'Ajuda muito, mas dá para começar levando a pessoa ao WhatsApp. Se o site atual atrapalha a venda, avisamos antes de gastar verba com ele.' },
        { q: 'Em quanto tempo sei se funciona?', a: 'Depende da verba e do preço do que você vende. O teste precisa juntar contatos ou vendas suficientes para a conta fazer sentido, e combinamos esse número antes de começar.' },
        { q: 'Vocês cuidam das postagens do Instagram?', a: 'Não. Fazemos os anúncios e a medição. A rotina de postagens fica com você ou com quem já cuida das suas redes.' },
      ]}
      offer={{
        title: 'Sua verba está virando venda?',
        text: 'Mostre suas campanhas de hoje, ou conte o que quer vender. Dizemos por onde começar e com quanto.',
        note: 'A primeira conversa é gratuita.',
        photo: foto('equipe-feliz', 'Mulher sorri à mesa de trabalho', '30%'),
      }}
    >
      <section className="csec" aria-labelledby="numeros-title">
        <div className="container">
          <h2 id="numeros-title" className="story-title reveal">
            Quatro números dizem se o anúncio se paga.
          </h2>
          <div className="ctext csec-lead reveal">
            <p>
              O painel do Google e da Meta mostra dezenas de números. Olhamos primeiro para estes quatro, todos os dias, porque eles seguem
              o caminho do dinheiro: a pessoa vê, clica, compra, e a verba volta ou não volta.
            </p>
          </div>
          <div className="reveal">
            <AdsMetrics />
          </div>
          <div className="ctext csec-lead reveal">
            <p>
              Depois lemos os quatro juntos. Clique barato que não compra sai caro, e clique caro pode valer a pena se a venda for boa. É a
              combinação que mostra o que ajustar.
            </p>
          </div>
          <div className="reveal">
            <AdsReading />
          </div>
        </div>
      </section>
    </SalesPage>
  );
}
