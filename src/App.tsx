import { useEffect, useLayoutEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Consent } from './components/Consent';
import { Footer, WhatsAppFloat } from './components/Footer';
import { Header } from './components/Header';
import { useRouteScroll } from './hooks/useRouteScroll';
import { useScrollFx } from './hooks/useScrollFx';
import { useSheetReveal } from './hooks/useSheetReveal';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { CasePage } from './pages/CasePage';
import { legalDocs } from './data/legal';
import { startTracking } from './lib/tracking';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { Home } from './pages/Home';
import { LegalPage } from './pages/LegalPage';
import { NotFound } from './pages/NotFound';
import { PostPage } from './pages/PostPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServicePage } from './pages/ServicePage';
import { ServicesPage } from './pages/ServicesPage';

// useLayoutEffect não roda no servidor (pré-renderização) e avisa; lá usa o useEffect, que também não roda.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function App() {
  const { pathname } = useLocation();
  // As animações de entrada já se armaram nos filhos (efeitos de layout rodam antes, no mesmo
  // quadro): pode tirar o "esconde até o JavaScript subir" do index.html.
  useIsoLayoutEffect(() => {
    (window as Window & { __kfReady?: boolean }).__kfReady = true;
    document.documentElement.classList.remove('kf-wait');
  }, []);
  useEffect(startTracking, []);
  useSmoothScroll();
  useRouteScroll();
  useScrollFx(pathname);
  useSheetReveal(pathname);

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/servicos" element={<ServicesPage />} />
          <Route path="/projetos" element={<ProjectsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<PostPage />} />
          <Route path="/contato" element={<ContactPage />} />
          <Route path="/servicos/:slug" element={<ServicePage />} />
          {/* Endereço antigo: os sites agora ficam só em Projetos. */}
          <Route path="/trabalhos/site-institucional-industrial" element={<Navigate to="/projetos/#sites" replace />} />
          <Route path="/trabalhos/:slug" element={<CasePage />} />
          {legalDocs.map((d) => (
            <Route key={d.slug} path={d.path} element={<LegalPage key={d.slug} doc={d} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
      <Consent />
    </>
  );
}
