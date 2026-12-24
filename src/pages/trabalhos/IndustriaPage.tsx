import { NeedPicker } from '../../components/demos/NeedPicker';
import { SiteViewer } from '../../components/demos/SiteViewer';
import { foto, fotoTopo, SalesPage, TwoSides } from '../../components/SalesPage';
import { caseData } from './shared';

export function IndustriaPage() {
  return (
    <SalesPage
      {...caseData('site-institucional-industrial')}
      brand="Site da Nobre Brasil"
      headline={['Vinte anos de fábrica', 'em um site à altura.']}
      lead="A Nobre Brasil fabrica resistências elétricas e sensores de temperatura. O site novo apresenta cada linha de produto e leva o cliente até o vendedor."
      photo={fotoTopo('eletrica', 'Mãos montam um circuito com fios coloridos em uma bancada')}
      second={{ label: 'Ver site no ar', href: 'https://gruponobrebrasil.com/' }}
      demo={<SiteViewer />}
      demoNote="Role dentro da janela para ver a página inicial."
      steps={{
        title: 'O que o site faz pela indústria.',
        items: [
          ['Organiza o catálogo', 'Resistências, controladores, sensores e automação, cada um no seu lugar.', foto('estante', 'Prateleiras de uma oficina cheias de peças')],
          ['É lido pelo Google', 'Cada página já sai pronta para o buscador entender.', foto('no-notebook', 'Mãos digitando em um notebook')],
          ['Abre conversa', 'O WhatsApp e a loja virtual ficam a um toque.', foto('no-celular', 'Homem sorri ao escrever no celular')],
          ['Mostra o que funciona', 'A empresa mede quantos contatos vieram do site.', foto('grafico', 'Celular mostra um gráfico de barras')],
        ],
      }}
      offer={{
        title: 'Sua empresa também merece um site à altura.',
        text: 'Conte o que você fabrica ou vende. Mostramos o que o seu site precisa ter para trazer contatos.',
        photo: foto('na-obra', 'Homem de capacete e colete olha para o alto em uma obra', '88%'),
      }}
    >
      <NeedPicker />
      <TwoSides
        before="Um portfólio técnico grande, difícil de achar no Google e que não virava contato para a equipe de vendas."
        after="Separamos o conteúdo por linha de produto, criamos um visual próprio e ligamos o site ao WhatsApp e à loja virtual."
      />
    </SalesPage>
  );
}
