// Pré-renderiza cada página do site em HTML estático, depois do build do cliente e do servidor.
// Saída: dist/index.html, dist/servicos/<slug>/index.html, dist/trabalhos/<slug>/index.html e dist/404.html.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const { render, allPages, notFoundMeta } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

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

function page(meta, routePath = meta.path) {
  const url = meta.path === '/' ? `${siteUrl}/` : `${siteUrl}${meta.path}`;
  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = swap(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`);
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);
  html = swap(html, /(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  html = swap(html, /(<meta property="og:title" content=")[^"]*(")/, `$1${esc(meta.title)}$2`);
  html = swap(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${esc(meta.description)}$2`);
  if (meta.noindex) html = html.replace('</title>', '</title>\n    <meta name="robots" content="noindex" />');
  // data-route: o cliente só reaproveita este HTML se estiver mesmo nesta rota (ver main.tsx).
  return swap(html, '<div id="root"></div>', `<div id="root" data-route="${routePath}">${render(routePath)}</div>`);
}

const write = (rel, html) => {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

const pages = allPages();
// Cada página sai em dois formatos, /servicos/x/index.html e /servicos/x.html: cada servidor
// resolve "/servicos/x" (sem barra no fim) de um jeito, e assim um dos dois sempre existe.
for (const meta of pages) {
  const html = page(meta);
  if (meta.path === '/') write('index.html', html);
  else {
    write(path.join(meta.path, 'index.html'), html);
    write(`${meta.path}.html`, html);
  }
}
write('404.html', page(notFoundMeta('/404'), '/404'));
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: ${pages.length} páginas + 404.html`);
