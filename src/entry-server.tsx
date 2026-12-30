import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from './App';

export { allPages, DEFAULT_IMAGE, notFoundMeta } from './lib/seo';
export { schemaFor } from './lib/schema';

/**
 * Pré-renderização: gera o HTML de uma rota no build (scripts/prerender.mjs). Assim o conteúdo já
 * vem no arquivo, e buscadores e robôs de IA que não rodam JavaScript leem a página inteira.
 */
export function render(path: string): string {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
  return renderToString(
    <StrictMode>
      <StaticRouter location={`${basename}${path}`} basename={basename}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
