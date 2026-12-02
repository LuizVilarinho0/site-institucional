import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
// Fonte servida pelo próprio site (sem Google Fonts): uma conexão a menos antes de mostrar o texto.
import '@fontsource-variable/schibsted-grotesk/wght.css';
import 'lenis/dist/lenis.css';
import './styles.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
