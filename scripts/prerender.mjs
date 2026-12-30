// Pré-renderiza cada página do site em HTML estático, depois do build do cliente e do servidor.
// Saída: dist/index.html, dist/servicos/<slug>/index.html, dist/trabalhos/<slug>/index.html e dist/404.html.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const { render, allPages, DEFAULT_IMAGE, notFoundMeta, schemaFor } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
// O endereço público já foi aplicado no index.html pelo build: lê do canonical da home.
const siteUrl = template.match(/<link rel="canonical" href="([^"]+?)\/?"/)[1];

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Troca o conteúdo de uma tag do <head>; falha alto se a tag sumir do index.html. */
function swap(html, pattern, replacement) {
  const found = typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html);
  if (!found) throw new Error(`prerender: não achei ${pattern} no index.html`);
  return html.replace(pattern, replacement);
}

// Rota sem a barra do fim, como o React Router e o main.tsx comparam ("/servicos/x").
const routeOf = (p) => p.replace(/\/+$/, '') || '/';

/**
 * Pré-carrega a foto do topo da própria página, e não a da home. Ela é o maior elemento da primeira tela:
 * baixar outra foto antes atrasa justo quem chega por anúncio, no celular.
 */
function heroPreload(body) {
  const link = (href, media) =>
    `<link rel="preload" as="image" type="image/webp" href="${href}"${media ? ` media="${media}"` : ''} fetchpriority="high" />`;
  const picture = body.match(/<picture class="shero-photo">.*?<\/picture>/s)?.[0];
  const main = (picture ?? body).match(/<img\b[^>]*fetchpriority="high"[^>]*>/)?.[0].match(/src="([^"]+\.webp)"/)?.[1];
  if (!main) return '';
  const phone = picture?.match(/srcSet="([^"]+)"/i)?.[1];
  return phone ? `${link(phone, '(max-width: 700px)')}\n    ${link(main, '(min-width: 701px)')}` : link(main);
}

function page(meta, routePath = routeOf(meta.path)) {
  const url = `${siteUrl}${meta.path}`;
  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = swap(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`);
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`);
  html = swap(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`);
  html = swap(html, /(<meta property="og:image" content=")[^"]*(")/, `$1${siteUrl}${meta.image ?? DEFAULT_IMAGE}$2`);
  const body = render(routePath);
  if (routePath !== '/') html = swap(html, /<!-- foto-do-topo.*?\/foto-do-topo -->/s, heroPreload(body));
  const schema = meta.noindex ? null : schemaFor(meta.path, siteUrl);
  if (schema) html = swap(html, '</head>', `  <script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n  </head>`);
  if (meta.noindex) html = html.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />');
  // data-route: o cliente só reaproveita este HTML se estiver mesmo nesta rota (ver main.tsx).
  return swap(html, '<div id="root"></div>', `<div id="root" data-route="${routePath}">${body}</div>`);
}

const write = (rel, html) => {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

const pages = allPages();
// /servicos/x/ → dist/servicos/x/index.html. Os endereços oficiais (links, canonical, sitemap)
// terminam em barra: é assim que o Render encontra o arquivo.
for (const meta of pages) {
  write(path.join(meta.path, 'index.html'), page(meta));
}
write('404.html', page(notFoundMeta('/404'), '/404'));
// Endereços que saíram do site e já estavam publicados: levam para a página que ficou no lugar.
const moved = { '/trabalhos/site-institucional-industrial/': '/projetos/' };
for (const [from, to] of Object.entries(moved)) {
  const url = `${siteUrl}${to}`;
  write(
    path.join(from, 'index.html'),
    `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8" /><title>Kairos</title><link rel="canonical" href="${url}" /><meta http-equiv="refresh" content="0; url=${url}" /></head><body><h1>Esta página mudou</h1><p><a href="${url}">Ver os projetos da Kairos</a></p></body></html>`,
  );
}
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: ${pages.length} páginas + 404.html`);
