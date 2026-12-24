import { asset } from '../../data/content';

export type Ramo = 'industria' | 'clinica' | 'restaurante';

export const RAMOS: Record<Ramo, { aba: string; marca: string; titulo: string; texto: string; botao: string; pontos: string[] }> = {
  industria: {
    aba: 'Indústria',
    marca: 'Ferraz Metais',
    titulo: 'Peças sob medida, no prazo.',
    texto: 'Corte, dobra e solda para máquinas industriais.',
    botao: 'Enviar desenho',
    pontos: ['Catálogo por tipo de peça', 'Desenho anexado no pedido', 'Orçamento pelo WhatsApp'],
  },
  clinica: {
    aba: 'Clínica',
    marca: 'Clínica Aurora',
    titulo: 'Seu dentista, perto de casa.',
    texto: 'Consultas de segunda a sábado, com hora marcada.',
    botao: 'Marcar consulta',
    pontos: ['Agenda ligada ao Google', 'Página de cada especialista', 'Lembrete no WhatsApp'],
  },
  restaurante: {
    aba: 'Restaurante',
    marca: 'Cantina Bela',
    titulo: 'Massa feita hoje, servida agora.',
    texto: 'Almoço e jantar no centro, de terça a domingo.',
    botao: 'Reservar mesa',
    pontos: ['Cardápio que você atualiza', 'Reserva em um toque', 'Mapa e horário certos'],
  },
};

/** Página de exemplo, montada em código. `loaded` (0 a 1) mostra o quanto ela já carregou. */
export function MiniSite({ ramo, loaded = 1 }: { ramo: Ramo; loaded?: number }) {
  const r = RAMOS[ramo];
  const on = (at: number) => (loaded >= at ? 'is-on' : undefined);
  return (
    <div className={`msite msite--${ramo}`}>
      <p className={`msite-brand msite-part ${on(0.25) ?? ''}`}>{r.marca}</p>
      <p className={`msite-title msite-part ${on(0.5) ?? ''}`}>{r.titulo}</p>
      <p className={`msite-text msite-part ${on(0.62) ?? ''}`}>{r.texto}</p>
      <p className={`msite-btn msite-part ${on(1) ?? ''}`}>{r.botao}</p>
      <div className={`msite-art msite-part ${on(0.85) ?? ''}`}>
        <img src={asset(`/img/pessoas/site-${ramo}.webp`)} alt="" width={1200} height={780} />
      </div>
    </div>
  );
}
