import { asset, hero, sites } from '../data/content';

/** Preços de exemplo: o mesmo produto, um preço para cada canal. */
const PRECOS: Record<string, string> = { ml: 'R$ 189,90', shopee: 'R$ 179,90', amazon: 'R$ 194,90', magalu: 'R$ 184,90' };

const ARTS: Record<string, () => JSX.Element> = {
  'operacao-de-marketplaces': () => (
    <div className="art art-loja">
      <img className="art-loja-foto" src={asset('/img/pessoas/mochila.webp')} alt="" width={900} height={900} loading="lazy" decoding="async" />
      <ul>
        {hero.channelLogos.map((l) => (
          <li key={l.key}>
            <span className={`hero-logo hero-logo--${l.key}`}>
              <img src={l.src} alt="" loading="lazy" />
            </span>
            <b>{PRECOS[l.key]}</b>
          </li>
        ))}
      </ul>
    </div>
  ),
  'trafego-pago': () => (
    <div className="art art-ads">
      <div className="art-post">
        <p>
          <b>Sua loja</b> Patrocinado
        </p>
        <img src={asset('/img/pessoas/abre-caixa.webp')} alt="" width={800} height={1000} loading="lazy" decoding="async" />
        <span>Comprar agora</span>
      </div>
      <div className="art-google">
        <small>Patrocinado</small>
        <b>Mochila para notebook 15”</b>
        <p>Com bolso frontal. Entrega para todo o Brasil.</p>
      </div>
    </div>
  ),
  seo: () => (
    <div className="art art-busca">
      <p>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 5 5" />
        </svg>
        mochila para <i />
      </p>
      <ul>
        <li>
          mochila para <b>notebook</b>
        </li>
        <li>
          mochila para <b>viagem</b>
        </li>
        <li>
          mochila para <b>trabalho feminina</b>
        </li>
        <li>
          mochila para <b>moto impermeável</b>
        </li>
      </ul>
    </div>
  ),
  'sites-e-landing-pages': () => (
    <div className="art art-site">
      <img className="art-site-pc" src={sites[0].desktop.src} alt="" width={sites[0].desktop.width} height={sites[0].desktop.height} loading="lazy" decoding="async" />
      <img className="art-site-cel" src={sites[0].mobile.src} alt="" width={sites[0].mobile.width} height={sites[0].mobile.height} loading="lazy" decoding="async" />
    </div>
  ),
  'sistemas-crm-e-automacao': () => (
    <div className="art art-sistema">
      <img src={asset('/img/crm/dashboard-1000.webp')} alt="" width={1000} height={625} loading="lazy" decoding="async" />
    </div>
  ),
};

/** Cena que mostra cada serviço em uso, no cartão da página inicial. Decorativa: o texto ao lado já diz tudo. */
export function ServiceArt({ slug }: { slug: string }) {
  const Art = ARTS[slug];
  return Art ? (
    <div className="scard-art" aria-hidden="true">
      <Art />
    </div>
  ) : null;
}
