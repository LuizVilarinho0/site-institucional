import { BusCamera } from '../../components/demos/BusCamera';
import { SalesPage, TwoSides } from '../../components/SalesPage';
import { caseData } from './shared';

export function EmbarquePage() {
  return (
    <SalesPage
      {...caseData('embarque-por-reconhecimento-facial')}
      brand="Embarque escolar com câmera"
      headline={['Cada aluno', 'no ônibus certo.']}
      lead="Uma câmera na porta reconhece o aluno, confere a linha dele e registra o embarque antes de o ônibus sair."
      second={{ label: 'Ver em vídeo', href: 'https://www.youtube.com/watch?v=lbcazQpTB08' }}
      demo={<BusCamera />}
      demoNote="Simulação com personagens desenhados. Nenhum rosto real é usado aqui."
      steps={{
        title: 'O que o sistema cuida.',
        items: [
          ['Reconhece', 'A câmera compara o rosto com o cadastro dos alunos.'],
          ['Decide', 'Libera o embarque ou avisa que aquele não é o ônibus.'],
          ['Transfere', 'Quando o aluno muda de linha, a regra muda junto.'],
          ['Registra', 'Cada embarque fica guardado, com histórico para consulta.'],
        ],
      }}
      offer={{
        title: 'Uma câmera pode conferir por você.',
        text: 'Entrada de pessoas, controle de acesso, contagem: conte o que a sua equipe confere no olho e dizemos o que dá para automatizar.',
      }}
    >
      <TwoSides
        before="Na correria da saída, um aluno pode entrar no ônibus errado ou seguir viagem sem que ninguém tenha anotado."
        after="Em um projeto em grupo, desenvolvemos o reconhecimento na porta, as regras de embarque e o histórico de cada viagem."
      />
    </SalesPage>
  );
}
