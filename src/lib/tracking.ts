import { cases } from '../data/content';

/**
 * Medição de visitas e de contatos, para saber quais anúncios trazem cliente.
 *
 * Os códigos das contas vêm das variáveis do build (GA4_ID, GOOGLE_ADS_ID, GOOGLE_ADS_CONTATO e
 * META_PIXEL_ID, ver README). Sem nenhuma delas, nada disto liga: o site não mostra aviso, não grava
 * cookie e não carrega nada de fora. Com elas, o visitante escolhe no aviso (components/Consent), e só
 * depois do "Aceitar" os scripts do Google e da Meta são baixados.
 */

export type TrackingIds = { ga: string; ads: string; adsLabel: string; pixel: string };
const EMPTY: TrackingIds = { ga: '', ads: '', adsLabel: '', pixel: '' };
// O typeof deixa este arquivo ser lido também pelo vite.config, onde a constante não existe.
const ids: TrackingIds = typeof __TRACKING__ === 'undefined' ? EMPTY : __TRACKING__;

const google = Boolean(ids.ga || ids.ads);
export const trackingOn = google || Boolean(ids.pixel);
/** De quem são os cookies: "do Google", "da Meta" ou "do Google e da Meta". */
export const trackersOf = [google && 'do Google', ids.pixel && 'da Meta'].filter(Boolean).join(' e ');

type W = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue?: unknown[]; push?: unknown; loaded?: boolean; version?: string };
  _fbq?: unknown;
};

/* ---------------- Escolha do visitante ---------------- */

export type Choice = 'sim' | 'nao';
const KEY = 'kairos-medicao';

export function getChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'sim' || v === 'nao' ? v : null;
  } catch {
    return null;
  }
}

export function setChoice(choice: Choice): void {
  try {
    localStorage.setItem(KEY, choice);
  } catch {
    // Navegador sem armazenamento: a escolha vale só para esta visita.
  }
  if (choice === 'sim') load();
  else if (loaded) {
    // Mudou de ideia: apaga o que foi gravado e recarrega, porque um script já baixado não se desliga.
    clearCookies();
    window.location.reload();
  }
}

function clearCookies() {
  const host = window.location.hostname.split('.');
  const domains = ['', ...host.map((_, i) => `; domain=.${host.slice(i).join('.')}`)];
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim())) {
    if (!/^(_ga|_gid|_gcl|_fbp|_fbc)/.test(name)) continue;
    for (const d of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`;
  }
}

/* ---------------- Scripts ---------------- */

// Endereço de chegada: traz os códigos do anúncio (gclid, fbclid, utm_…). A navegação interna troca de
// página sem eles, então ficam guardados aqui, só na memória.
const entrySearch = typeof window === 'undefined' ? '' : window.location.search;
let loaded = false;

function addScript(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function load() {
  if (loaded || !trackingOn) return;
  loaded = true;
  const w = window as W;

  // Aceitou depois de mudar de página: devolve os códigos do anúncio ao endereço, onde os scripts os leem.
  if (entrySearch && !window.location.search) {
    history.replaceState(history.state, '', window.location.pathname + entrySearch + window.location.hash);
  }

  if (google) {
    w.dataLayer = w.dataLayer ?? [];
    w.gtag = function gtag() {
      // O Google espera o objeto `arguments`, e não uma lista comum.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    const all = (v: string) => ({ ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    w.gtag('consent', 'default', all('denied'));
    w.gtag('consent', 'update', all('granted'));
    w.gtag('js', new Date());
    if (ids.ga) w.gtag('config', ids.ga);
    if (ids.ads) w.gtag('config', ids.ads);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${ids.ga || ids.ads}`);
  }

  if (ids.pixel) {
    const fbq: NonNullable<W['fbq']> = (...args: unknown[]) => {
      if (fbq.callMethod) fbq.callMethod(...args);
      else fbq.queue!.push(args);
    };
    fbq.queue = [];
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    w.fbq = fbq;
    w._fbq = fbq;
    fbq('init', ids.pixel);
    fbq('track', 'PageView');
    addScript('https://connect.facebook.net/en_US/fbevents.js');
  }
}

/* ---------------- Contatos ---------------- */

type Method = 'whatsapp' | 'formulario' | 'email';

/** Um contato iniciado. Vai só o meio e a página: nunca o nome, o telefone ou o texto da pessoa. */
export function trackContact(method: Method): void {
  if (!loaded) return;
  const w = window as W;
  w.gtag?.('event', 'generate_lead', { method, page_path: window.location.pathname });
  if (ids.ads && ids.adsLabel) w.gtag?.('event', 'conversion', { send_to: `${ids.ads}/${ids.adsLabel}` });
  w.fbq?.('track', method === 'formulario' ? 'Lead' : 'Contact', { content_name: window.location.pathname });
}

/** Origem do anúncio, lida do endereço (utm_source e utm_campaign), sem cookie. */
const origin = (() => {
  const q = new URLSearchParams(entrySearch);
  return ['utm_source', 'utm_campaign']
    .map((k) => (q.get(k) ?? '').replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 40))
    .filter(Boolean)
    .join(', ');
})();

/** Acrescenta ao fim da mensagem pronta do WhatsApp o anúncio que trouxe a pessoa. */
export function withOrigin(href: string): string {
  if (!origin) return href;
  const url = new URL(href);
  const text = url.searchParams.get('text') ?? '';
  const mark = `(Anúncio: ${origin})`;
  if (text.includes(mark)) return href;
  return `${url.origin}${url.pathname}?text=${encodeURIComponent(`${text}\n\n${mark}`)}`;
}

/** Liga a medição (se o visitante já aceitou) e escuta os cliques de contato do site inteiro. */
export function startTracking(): () => void {
  if (getChoice() === 'sim') load();
  const demo = cases.find((c) => c.product?.demoUrl)?.product?.demoUrl;
  const onClick = (e: MouseEvent) => {
    if (e.type === 'auxclick' && e.button !== 1) return;
    const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]');
    if (!a) return;
    if (a.href.startsWith('https://wa.me/')) {
      a.href = withOrigin(a.href);
      trackContact('whatsapp');
    } else if (a.protocol === 'mailto:') trackContact('email');
    else if (demo && loaded && a.href.startsWith(demo)) (window as W).gtag?.('event', 'abrir_demonstracao');
  };
  // Na fase de captura: o endereço precisa estar pronto antes de o navegador seguir o link.
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
  return () => {
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('auxclick', onClick, true);
  };
}
