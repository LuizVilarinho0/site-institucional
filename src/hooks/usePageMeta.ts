import { useEffect } from 'react';
import { absolute, DEFAULT_IMAGE, type PageMeta } from '../lib/seo';

/** Cria a tag no <head> se ela ainda não existir e devolve a tag. */
function headTag<T extends HTMLElement>(selector: string, create: () => T): T {
  return (document.head.querySelector<T>(selector) ?? document.head.appendChild(create())) as T;
}

function setMeta(attr: 'name' | 'property', key: string, content: string | null) {
  const tag = headTag(`meta[${attr}="${key}"]`, () => {
    const m = document.createElement('meta');
    m.setAttribute(attr, key);
    return m;
  });
  if (content === null) tag.remove();
  else tag.setAttribute('content', content);
}

/**
 * Título, descrição, canonical e prévia de compartilhamento (Open Graph) da página atual.
 * O index.html já sai com os valores da home; aqui eles mudam conforme a rota.
 */
export function usePageMeta(meta: PageMeta): void {
  const { path, title, description, noindex, image = DEFAULT_IMAGE } = meta;
  useEffect(() => {
    const url = absolute(__SITE_URL__, path);
    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', absolute(__SITE_URL__, image));
    setMeta('name', 'robots', noindex ? 'noindex' : null);
    const canonical = headTag('link[rel="canonical"]', () => {
      const l = document.createElement('link');
      l.rel = 'canonical';
      return l;
    });
    canonical.href = url;
  }, [path, title, description, noindex, image]);
}
