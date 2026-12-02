import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
// Fonte servida pelo próprio site (sem Google Fonts): uma conexão a menos antes de mostrar o texto.
import '@fontsource-variable/schibsted-grotesk/wght.css';
import 'lenis/dist/lenis.css';
import './styles.css';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// O HTML de cada página vem pré-renderizado do build (scripts/prerender.mjs). Se ele é desta rota, o
// React só liga os eventos por cima (hydrate). Se não é (um endereço que caiu no index.html da home,
// como uma página que não existe), descarta e monta do zero.
const root = document.getElementById('root')!;
const here = window.location.pathname.slice(basename.length).replace(/\/+$/, '') || '/';
if (root.dataset.route === here && root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  root.textContent = '';
  createRoot(root).render(app);
}
