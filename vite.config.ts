import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { posts } from './src/data/blog';
import { cases, company, founders, services, sites, WHATSAPP_DISPLAY } from './src/data/content';
import { absolute, allPages, clip, homeMeta } from './src/lib/seo';

// BASE_PATH: subpasta onde o site fica (ex.: /site-institucional/ no GitHub Pages). Padrão: raiz.
// SITE_URL: endereço público completo, sem barra no fim. Vai no canonical, no sitemap, nas prévias
// de link e no JSON-LD. Ao trocar para o domínio próprio, mude só esta variável no Render.
const DEFAULT_SITE_URL = 'https://kairos-site-13wm.onrender.com';

/**
 * Códigos das contas de medição, das variáveis do Render. Vazio = desligado. Um código digitado errado
 * derruba o build (a versão anterior continua no ar), em vez de a verba rodar sem medir nada.
 */
function trackingIds(env: Record<string, string>) {
  const read = (key: string, format: RegExp, example: string) => {
    const v = (env[key] ?? '').trim();
    if (v && !format.test(v)) throw new Error(`${key}: "${v}" não parece um código válido. Exemplo: ${example}`);
    return v;
  };
  const ids = {
    ga: read('GA4_ID', /^G-[A-Z0-9]{6,}$/, 'G-ABC123DEF4'),
    ads: read('GOOGLE_ADS_ID', /^AW-\d{6,}$/, 'AW-123456789'),
    adsLabel: read('GOOGLE_ADS_CONTATO', /^[\w-]{8,}$/, 'AbC-D_efG-h12_34-567'),
    pixel: read('META_PIXEL_ID', /^\d{10,}$/, '123456789012345'),
  };
  if (Boolean(ids.ads) !== Boolean(ids.adsLabel)) throw new Error('GOOGLE_ADS_ID e GOOGLE_ADS_CONTATO andam juntos: preencha os dois.');
  return ids;
}

/** Arquivos para buscadores e IAs, gerados a partir do mesmo conteúdo do site a cada build. */
function seoFiles(siteUrl: string, base: string): Plugin {
  const url = (path: string) => absolute(siteUrl, path);
  return {
    name: 'kairos-seo',
    transformIndexHtml: {
      order: 'post',
      handler: (html, ctx) => {
        let out = html.split('__SITE_URL__').join(siteUrl);
        // Pré-carrega a fonte (só o alfabeto latino, o que o site usa) para o texto não piscar.
        const font = Object.keys(ctx.bundle ?? {}).find((f) => /schibsted-grotesk-latin-wght-normal.*\.woff2$/.test(f));
        if (font) {
          out = out.replace(
            '</title>',
            `</title>\n    <link rel="preload" as="font" type="font/woff2" href="${base}${font}" crossorigin />`,
          );
        }
        return out;
      },
    },
    generateBundle() {
      const pages = allPages().filter((p) => !p.noindex);

      // Só os textos do blog têm uma data própria. O Google ignora a data quando ela muda sem o texto mudar.
      const lastmod = (path: string) => {
        const date = posts.find((p) => `/blog/${p.slug}/` === path)?.date;
        return date ? `<lastmod>${date}</lastmod>` : '';
      };
      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...pages.map((p) => `  <url><loc>${url(p.path)}</loc>${lastmod(p.path)}</url>`),
        '</urlset>',
        '',
      ].join('\n');

      const robots = [
        `# ${company.name}: gestão de marketplaces e desenvolvimento de software`,
        'User-agent: *',
        'Allow: /',
        '',
        '# Buscadores e assistentes de IA: liberados para ler e citar o site.',
        ...[
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'ClaudeBot',
          'Claude-SearchBot',
          'Claude-User',
          'PerplexityBot',
          'Perplexity-User',
          'Google-Extended',
          'Applebot-Extended',
        ].map((bot) => `User-agent: ${bot}`),
        'Allow: /',
        '',
        `Sitemap: ${url('/sitemap.xml')}`,
        '',
      ].join('\n');

      const uniqueCases = cases.filter((c, i) => cases.findIndex((x) => x.slug === c.slug) === i);
      const caseLine = (c: (typeof cases)[number]) => `- [${c.title}](${url(`/trabalhos/${c.slug}/`)}): ${clip(c.summary, 220)}`;
      const llms = [
        `# ${company.name}`,
        '',
        `> ${homeMeta.description}`,
        '',
        `${company.name} é uma empresa de ${company.city.replace(' · ', ' (')}), que cuida de marketplaces (Mercado Livre, Shopee, Amazon e Magalu), tráfego pago e SEO, e desenvolve sites, CRMs e automações sob medida. ${company.coverage}. Fundadores: ${founders.map((f) => f.name).join(' e ')}.`,
        '',
        '## Serviços',
        '',
        ...services.map((s) => `- [${s.title}](${url(`/servicos/${s.slug}/`)}): ${clip(s.text, 220)}`),
        '',
        '## Projetos da Kairos',
        '',
        ...uniqueCases.filter((c) => !c.before).map(caseLine),
        ...sites.map((s) => `- [Site ${s.name}](${url('/projetos/#sites')}): ${clip(s.text, 220)}`),
        '',
        '## Experiência dos fundadores, anterior ou fora da Kairos',
        '',
        ...uniqueCases.filter((c) => c.before).map(caseLine),
        '',
        '## Blog',
        '',
        ...posts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}/`)}): ${clip(p.description, 220)}`),
        '',
        '## Contato',
        '',
        `- Site: ${url('/')}`,
        `- E-mail: ${company.email}`,
        `- WhatsApp: ${WHATSAPP_DISPLAY}`,
        '',
      ].join('\n');

      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap });
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots });
      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llms });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const siteUrl = (env.SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '');
  const base = env.BASE_PATH || '/';
  return {
    base,
    define: { __SITE_URL__: JSON.stringify(siteUrl), __TRACKING__: JSON.stringify(trackingIds(env)) },
    // Build do servidor (pré-renderização): empacota as dependências junto, para rodar no Node sem
    // depender de como cada pacote (GSAP, Lenis) se publica.
    ssr: { noExternal: true },
    plugins: [react(), seoFiles(siteUrl, base)],
  };
});
