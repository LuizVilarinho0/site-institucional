import { LinkButton } from '../components/ui';
import { ArrowIcon } from '../components/Icons';
import { useLocation } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';
import { notFoundMeta } from '../lib/seo';

export function NotFound() {
  usePageMeta(notFoundMeta(useLocation().pathname));
  return (
    <section className="notfound container">
      <p className="mono">Erro 404</p>
      <h1 className="two-tone display-lg">
        <span className="tt-strong">Página não</span> <span className="tt-soft">encontrada.</span>
      </h1>
      <p>O endereço pode ter mudado. Veja os serviços e os trabalhos a partir da página inicial.</p>
      <LinkButton href="/" icon={<ArrowIcon />} size="lg">
        Voltar ao início
      </LinkButton>
    </section>
  );
}
