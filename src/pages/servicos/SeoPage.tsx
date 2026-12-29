import { CaseFacts, CaseList, CaseTable, Topic } from '../../components/CaseStudy';
import { foto, fotoTopo, SalesPage } from '../../components/SalesPage';
import { serviceData } from './shared';

/** O que o Google lê no código de uma página. O trecho em destaque é o que escrevemos para cada uma. */
const CODIGO: [antes: string, destaque: string, depois: string][] = [
  ['<title>', 'Conserto de portão eletrônico em Ribeirão Preto', '</title>'],
  ['<meta name="description" content="', 'Atendimento no mesmo dia, de segunda a sábado. Peça o orçamento pelo WhatsApp.', '">'],
  ['<link rel="canonical" href="', 'https://suaempresa.com.br/conserto-de-portao/', '">'],
  ['<script type="application/ld+json">{ "@type": "', 'LocalBusiness', '", … }</script>'],
];

/** Serviço "SEO": como a busca funciona, o que ajustamos e como medimos. */
export function SeoPage() {
  const { service, ...d } = serviceData('seo');
  return (
    <SalesPage
      {...d}
      brand={service.title}
      headline={['Quem procura', 'precisa achar você.']}
      lead="Preparamos o seu site para ser encontrado, entendido e escolhido por quem já procura o que você vende, no Google e nas respostas de inteligência artificial."
      photo={fotoTopo('cliente-achou', 'Mulher sorri ao olhar para o celular, na mesa de casa')}
      second={{ label: 'Leia no blog', href: '/blog/como-aparecer-no-google/' }}
      demo={
        <CaseFacts
          items={[
            ['Frentes', 'Técnica, conteúdo e busca local'],
            ['Começa por', 'Auditoria do site atual'],
            ['Ferramentas', 'Search Console, PageSpeed Insights e Perfil da Empresa'],
            ['Medido por', 'Impressões, cliques, CTR e posição média'],
          ]}
        />
      }
      faq={[
        { q: 'Vocês garantem o primeiro lugar?', a: 'Não, e ninguém pode garantir: quem decide é o Google. O que fazemos é deixar o site em condição de disputar e mostrar a evolução.' },
        { q: 'Quanto tempo leva?', a: 'Segundo o próprio Google, uma mudança pode fazer efeito em horas ou em vários meses. Depende da concorrência e do estado atual do site.' },
        { q: 'Serve para quem atende só uma cidade?', a: 'Serve muito. Para esse caso, cuidamos também do Perfil da Empresa, o quadro do Google com endereço, fotos e avaliações.' },
        { q: 'Preciso trocar de site?', a: 'Nem sempre. Olhamos o atual primeiro e dizemos se vale arrumar ou refazer.' },
      ]}
      offer={{
        title: 'O que aparece quando procuram por você?',
        text: 'Mande o endereço do seu site. Dizemos como ele aparece hoje e o que mudar primeiro.',
        note: 'A primeira conversa é gratuita.',
        photo: foto('dona-loja', 'Dona de loja sorri de braços cruzados', '88%'),
      }}
    >
      <Topic id="o-que-e" title="O que é SEO">
        <p>
          SEO é a sigla em inglês para <b>otimização para mecanismos de busca</b>. É o trabalho de ajustar o código, o conteúdo e a presença
          da empresa na internet para que as páginas certas apareçam nas buscas certas.
        </p>
        <p>
          No anúncio, você paga por clique e aparece no mesmo dia. No SEO, o clique não é cobrado, mas o resultado se constrói aos poucos e
          depende da concorrência. Os dois funcionam bem juntos: o anúncio traz venda agora, e o SEO reduz a dependência da verba depois.
        </p>
      </Topic>

      <Topic id="como-funciona" title="Como o Google chega à sua página">
        <p>
          O Google descreve a busca em três etapas. Um problema em qualquer uma delas tira a página do resultado, por melhor que seja o
          conteúdo. É por isso que o trabalho começa pela parte técnica.
        </p>
        <CaseTable
          caption="As três etapas e o que ajustamos em cada uma"
          head={['Etapa', 'O que o Google faz', 'O que ajustamos']}
          rows={[
            ['Rastreamento', 'O Googlebot descobre e visita as páginas do site', 'robots.txt, sitemap.xml, links internos, erros 404 e redirecionamentos'],
            ['Indexação', 'Lê texto, imagens e código, e decide o que guardar no índice', 'Endereço canônico, páginas repetidas, títulos, dados estruturados e conteúdo que depende de JavaScript'],
            ['Exibição', 'Escolhe as páginas mais relevantes para cada busca', 'Conteúdo que responde à pergunta, velocidade, ligação entre páginas e busca local'],
          ]}
        />
      </Topic>

      <Topic id="codigo" title="O que fica escrito no código">
        <p>
          Antes de mostrar uma página, o Google lê informações que o visitante não vê. Muitos sites deixam esses campos vazios ou repetem o
          mesmo texto em todas as páginas. Escrevemos cada um deles, página por página:
        </p>
        <pre className="codehead" tabIndex={0} aria-label="Exemplo do código de uma página">
          <code>
            {CODIGO.map(([antes, destaque, depois]) => (
              <span key={antes}>
                {antes}
                <b>{destaque}</b>
                {depois}
                {'\n'}
              </span>
            ))}
          </code>
        </pre>
        <CaseList
          items={[
            ['Título (title)', 'A linha clicável do resultado. Leva o serviço e a cidade que a pessoa digitou.'],
            ['Descrição (meta description)', 'O resumo embaixo do título. Não muda a posição, mas ajuda a ganhar o clique.'],
            ['Endereço canônico (canonical)', 'Diz qual é a página oficial quando o mesmo conteúdo abre em mais de um endereço.'],
            ['Dados estruturados (JSON-LD)', 'Informam em formato padrão o que a página é: empresa, produto, preço, avaliação ou pergunta frequente.'],
          ]}
        />
      </Topic>

      <Topic id="velocidade" title="Velocidade e estabilidade">
        <p>
          O Google mede a experiência de quem abre a página com três números, os <b>Core Web Vitals</b>. Eles vêm de visitas reais, feitas no
          navegador Chrome, e não só de um teste de laboratório.
        </p>
        <CaseTable
          caption="As metas do Google"
          head={['Medida', 'O que ela mede', 'Meta']}
          rows={[
            ['LCP', 'Tempo até o maior elemento da tela aparecer', 'Até 2,5 segundos'],
            ['INP', 'Tempo entre o toque e a resposta da página', 'Até 200 milissegundos'],
            ['CLS', 'Quanto o conteúdo pula enquanto carrega', 'Até 0,1'],
          ]}
          note="A meta vale para 75% das visitas, com celular e computador medidos em separado."
        />
        <p>
          Para chegar lá, comprimimos as imagens, adiamos os programas que não são necessários na abertura, reservamos o espaço de cada foto
          e entregamos o HTML já pronto pelo servidor.
        </p>
      </Topic>

      <Topic id="local" title="Busca local e respostas de IA">
        <CaseList
          items={[
            ['Perfil da Empresa no Google', 'Categoria, área de atendimento, horário, fotos e resposta às avaliações. É o que aparece no mapa quando alguém procura um serviço perto.'],
            ['Dados iguais em todo lugar', 'Nome, telefone e cidade escritos do mesmo jeito no site, no perfil e nas redes, para o Google ligar tudo à mesma empresa.'],
            ['Respostas de IA', 'Segundo o Google, a página precisa estar no índice e poder aparecer na busca com um trecho de texto. Não é necessário criar arquivo especial para isso.'],
            ['Conteúdo que responde', 'Cada serviço ganha uma página própria, com a resposta logo no começo. É o formato que a busca e as respostas de IA conseguem citar.'],
          ]}
        />
      </Topic>

      <Topic id="medicao" title="Como acompanhamos">
        <p>
          Os dados vêm do <b>Search Console</b>, a ferramenta gratuita do Google que mostra por quais buscas o site aparece. Lemos os números
          juntos, porque é a combinação que indica o próximo ajuste:
        </p>
        <CaseTable
          caption="O que os números costumam indicar"
          head={['O que aparece', 'O que costuma ser', 'O que fazemos']}
          rows={[
            ['Muitas impressões e poucos cliques', 'O título não convence, ou responde a outra busca', 'Reescrever título e descrição'],
            ['Posição média entre 8 e 20', 'O Google entende a página, mas prefere outras', 'Completar o conteúdo e apontar links internos para ela'],
            ['Página sem nenhuma impressão', 'Não está no índice, ou ninguém busca aquele termo', 'Conferir a indexação e rever a pesquisa de termos'],
            ['Queda depois de uma mudança', 'Endereço trocado sem redirecionamento, ou texto removido', 'Corrigir o caminho e comparar com a versão anterior'],
          ]}
        />
      </Topic>

      <Topic id="etapas" title="Como o trabalho começa">
        <CaseTable
          caption="Da auditoria ao acompanhamento"
          head={['Etapa', 'O que fazemos', 'O que você recebe']}
          rows={[
            ['Auditoria', 'Verificamos rastreamento, indexação, velocidade, títulos e páginas repetidas', 'Lista de problemas, em ordem de importância'],
            ['Pesquisa de termos', 'Levantamos o que os seus clientes digitam e com que intenção', 'Mapa de buscas, com a página que responde a cada uma'],
            ['Correção técnica', 'Arrumamos o que impede o Google de ler ou guardar as páginas', 'Site corrigido e sitemap enviado'],
            ['Conteúdo', 'Escrevemos ou reescrevemos as páginas de serviço e os textos do blog', 'Uma página clara por assunto'],
            ['Acompanhamento', 'Lemos o Search Console e ajustamos', 'Relatório com o que subiu, o que caiu e o próximo passo'],
          ]}
        />
      </Topic>
    </SalesPage>
  );
}
