import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { cases, company, services, WHATSAPP_DISPLAY } from './src/data/content';
import { absolute, allPages, clip, homeMeta } from './src/lib/seo';

// BASE_PATH: subpasta onde o site fica (ex.: /site-institucional/ no GitHub Pages). Padrão: raiz.
// SITE_URL: endereço público completo, sem barra no fim. Vai no canonical, no sitemap, nas prévias
// de link e no JSON-LD. Ao trocar para o domínio próprio, mude só esta variável no Render.
const DEFAULT_SITE_URL = 'https://kairos-site-13wm.onrender.com';

/** Arquivos para buscadores e IAs, gerados a partir do mesmo conteúdo do site a cada build. */
function seoFiles(siteUrl: string, base: string): Plugin {
  const today = new Date().toISOString().slice(0, 10);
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

      const sitemap = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...pages.map(
          (p) =>
            `  <url><loc>${url(p.path)}</loc><lastmod>${today}</lastmod><priority>${p.path === '/' ? '1.0' : '0.8'}</priority></url>`,
        ),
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
      const llms = [
        `# ${company.name}`,
        '',
        `> ${homeMeta.description}`,
        '',
        `${company.name} é uma empresa de ${company.city.replace(' · ', ' (')}), com duas frentes no mesmo contrato: gestão de operações de e-commerce em marketplaces (Mercado Livre, Shopee, Amazon e Magalu), guiada por margem de contribuição, e desenvolvimento de software sob medida (sites, CRMs e automações). ${company.coverage}.`,
        '',
        '## Serviços',
        '',
        ...services.map((s) => `- [${s.title}](${url(`/servicos/${s.slug}/`)}): ${clip(s.text, 220)}`),
        '',
        '## Trabalhos',
        '',
        ...uniqueCases.map((c) => `- [${c.title}](${url(`/trabalhos/${c.slug}/`)}): ${clip(c.summary, 220)}`),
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
    define: { __SITE_URL__: JSON.stringify(siteUrl) },
    // Build do servidor (pré-renderização): empacota as dependências junto, para rodar no Node sem
    // depender de como cada pacote (GSAP, Lenis) se publica.
    ssr: { noExternal: true },
    plugins: [react(), seoFiles(siteUrl, base)],
  };
});
