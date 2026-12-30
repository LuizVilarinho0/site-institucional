import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { company, messages, nav, services, WHATSAPP_DISPLAY, whatsappLink } from '../data/content';
import { legalDocs } from '../data/legal';
import { serviceUrl } from '../lib/urls';
import { Wordmark } from './Brand';
import { ConsentLink } from './Consent';
import { GitHubIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from './Icons';
import { LinkButton } from './ui';

/** Páginas sem o convite: a de contato já é o convite, e nas de termos ele não cabe. */
const NO_CALL = ['/contato', ...legalDocs.map((d) => d.path.replace(/\/$/, ''))];

const SOCIAL = [
  { label: 'LinkedIn', href: company.social.linkedin, Icon: LinkedInIcon },
  { label: 'GitHub', href: company.social.github, Icon: GitHubIcon },
  { label: 'Instagram', href: company.social.instagram, Icon: InstagramIcon },
];

/** Fim de todas as páginas: convite curto, links em colunas e a linha legal. */
export function Footer() {
  const { pathname } = useLocation();
  const call = !NO_CALL.includes(pathname.replace(/\/$/, ''));
  return (
    <footer className="footer" data-tone="dark">
      <div className="container">
        {call && (
          <section className="footer-call" aria-labelledby="footer-call-title">
            <div>
              <h2 id="footer-call-title">Vamos conversar?</h2>
              <p>A primeira conversa é gratuita, e respondemos em até 1 dia útil.</p>
            </div>
            <div className="footer-call-actions">
              <LinkButton href={whatsappLink(messages.geral)} variant="light" icon={<WhatsAppIcon size={18} />}>
                Chamar no WhatsApp
              </LinkButton>
              <LinkButton href="/contato/" variant="glass">
                Preencher formulário
              </LinkButton>
            </div>
          </section>
        )}

        <div className="footer-cols">
          <div className="footer-brand">
            <a href="/" className="footer-logo" aria-label="Kairos, página inicial">
              <Wordmark />
            </a>
            <p>E-commerce, marketing e desenvolvimento. Ribeirão Preto, SP, com atendimento em todo o Brasil.</p>
          </div>
          <nav aria-labelledby="footer-pages">
            <h3 id="footer-pages">Páginas</h3>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-services">
            <h3 id="footer-services">Serviços</h3>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <a href={serviceUrl(s.slug)}>{s.title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3>Contato</h3>
            <ul>
              <li>
                <a href={whatsappLink(messages.geral)} target="_blank" rel="noopener noreferrer">
                  {WHATSAPP_DISPLAY.replace('+55 16', '(16)')}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            </ul>
            <div className="footer-social">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-legal">
          <p>
            © {new Date().getFullYear()} {company.name}
            {company.cnpj && <span>CNPJ {company.cnpj}</span>}
          </p>
          <nav aria-label="Privacidade e termos">
            {legalDocs.map((d) => (
              <a key={d.slug} href={d.path}>
                {d.label}
              </a>
            ))}
            <ConsentLink />
          </nav>
        </div>
      </div>
    </footer>
  );
}

/** Botão que aparece depois da primeira dobra e some no rodapé, que já tem o WhatsApp. */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const left = document.documentElement.scrollHeight - window.scrollY - window.innerHeight;
      const footer = document.querySelector<HTMLElement>('.footer')?.offsetHeight ?? 0;
      setVisible(window.scrollY > window.innerHeight * 0.9 && left > footer * 0.45);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      className={`wa-float ${visible ? 'is-visible' : ''}`}
      href={whatsappLink(messages.geral)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      tabIndex={visible ? 0 : -1}
    >
      <WhatsAppIcon size={24} />
    </a>
  );
}
