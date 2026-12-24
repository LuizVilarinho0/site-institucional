import { BusCamera } from '../../components/demos/BusCamera';
import { foto, fotoTopo, SalesPage, TwoSides } from '../../components/SalesPage';
import { caseData } from './shared';

export function EmbarquePage() {
  return (
    <SalesPage
      {...caseData('embarque-por-reconhecimento-facial')}
      brand="Embarque escolar com câmera"
      headline={['Cada aluno', 'no ônibus certo.']}
      lead="Uma câmera na porta reconhece o aluno, confere a linha dele e registra o embarque antes de o ônibus sair."
      photo={fotoTopo('indo-escola', 'Dois alunos de mochila, vistos de costas, na escada da escola')}
      second={{ label: 'Ver em vídeo', href: 'https://www.youtube.com/watch?v=lbcazQpTB08' }}
      demo={<BusCamera />}
      demoNote="Simulação com fotos de modelos adultos. Nenhum rosto é lido de verdade aqui."
      steps={{
        title: 'O que o sistema cuida.',
        items: [
          ['Reconhece', 'A câmera compara o rosto com o cadastro dos alunos.', foto('na-porta', 'Aluno de mochila, visto de costas, diante da porta da escola')],
          ['Decide', 'Libera o embarque ou avisa que aquele não é o ônibus.', foto('onibus', 'Frente de um ônibus escolar amarelo')],
          ['Transfere', 'Quando o aluno muda de linha, a regra muda junto.', foto('frota', 'Ônibus escolares estacionados, vistos de cima')],
          ['Registra', 'Cada embarque fica guardado, com histórico para consulta.', foto('bancos', 'Corredor de um ônibus vazio')],
        ],
      }}
      offer={{
        title: 'Uma câmera pode conferir por você.',
        text: 'Entrada de pessoas, controle de acesso, contagem: conte o que a sua equipe confere no olho e dizemos o que dá para automatizar.',
        photo: foto('janela-onibus', 'Interior de um ônibus em movimento'),
      }}
    >
      <TwoSides
        before="Na correria da saída, um aluno pode entrar no ônibus errado ou seguir viagem sem que ninguém tenha anotado."
        after="Em um projeto em grupo, desenvolvemos o reconhecimento na porta, as regras de embarque e o histórico de cada viagem."
      />
    </SalesPage>
  );
}
