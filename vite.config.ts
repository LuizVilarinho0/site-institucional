import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH: subpasta onde o site fica (ex.: /site-institucional/ no GitHub Pages). Padrão: raiz.
// SITE_URL: endereço público completo, usado na imagem de compartilhamento (WhatsApp e redes).
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const siteUrl = env.SITE_URL?.replace(/\/$/, '');
  return {
    base: env.BASE_PATH || '/',
    plugins: [
      react(),
      {
        name: 'og-image-absoluta',
        transformIndexHtml: (html: string) =>
          siteUrl ? html.replace('content="/brand/kairos-og.png"', `content="${siteUrl}/brand/kairos-og.png"`) : html,
      },
    ],
  };
});
