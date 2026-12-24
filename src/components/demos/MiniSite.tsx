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

function Desenho({ ramo }: { ramo: Ramo }) {
  if (ramo === 'industria')
    return (
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <g className="msite-turn">
          {Array.from({ length: 10 }, (_, i) => (
            <rect key={i} x="86" y="10" width="28" height="40" rx="4" transform={`rotate(${i * 36} 100 100)`} />
          ))}
          <circle cx="100" cy="100" r="66" />
          <circle cx="100" cy="100" r="28" className="msite-hole" />
        </g>
      </svg>
    );
  if (ramo === 'clinica')
    return (
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <path d="M100 48C78 26 34 32 34 78c0 30 14 42 20 72 3 18 8 30 18 30 14 0 10-46 28-46s14 46 28 46c10 0 15-12 18-30 6-30 20-42 20-72 0-46-44-52-66-30Z" />
        <path d="M58 76c2-14 12-20 22-20" className="msite-shine" />
      </svg>
    );
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="92" />
      <circle cx="100" cy="100" r="66" className="msite-hole" />
      <path d="M58 104c14-34 30 30 44-2s28 24 42-6M60 122c16-22 30 22 44-2s26 16 38-4M66 86c12-22 26 18 38-4s22 12 32-2" className="msite-shine" />
    </svg>
  );
}

/** Página de exemplo, desenhada em código. `loaded` (0 a 1) mostra o quanto ela já carregou. */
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
        <Desenho ramo={ramo} />
      </div>
    </div>
  );
}
