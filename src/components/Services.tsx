import { useState } from 'react';
import { services, servicesIntro, whatsappLink, type Service } from '../data/content';
import { ArrowIcon, CheckIcon } from './Icons';
import { PreviewDialog } from './Preview';
import { Button, LinkButton, MonoBar, Sheet, TwoTone } from './ui';

// Com barra no fim: é o endereço em que o Render serve o HTML pré-renderizado da página.
export const serviceUrl = (slug: string) => `/servicos/${slug}/`;

function ServiceModal({ item, onClose }: { item: Service | null; onClose: () => void }) {
  return (
    <PreviewDialog
      open={!!item}
      onClose={onClose}
      labelledBy="service-modal-title"
      cover={item && <img src={item.image.src} alt={item.image.alt} decoding="async" />}
    >
      {item && (
        <>
          <div className="cm-meta mono">
            <span>Serviço</span>
            <span>{item.unit}</span>
          </div>
          <h3 id="service-modal-title" className="cm-title">
            {item.title}
          </h3>
          <p className="cm-summary">{item.text}</p>
          <h4 className="mono cm-h">O que está incluso</h4>
          <ul className="check-list">
            {item.items.map((d) => (
              <li key={d}>
                <CheckIcon size={14} />
                {d}
              </li>
            ))}
          </ul>
          <div className="cm-actions">
            <LinkButton href={serviceUrl(item.slug)} icon={<ArrowIcon />}>
              Saiba mais
            </LinkButton>
            <a className="cm-link" href={whatsappLink(item.message)} target="_blank" rel="noopener noreferrer">
              {item.cta} <ArrowIcon size={14} />
            </a>
          </div>
        </>
      )}
    </PreviewDialog>
  );
}

export function Services() {
  const [open, setOpen] = useState<Service | null>(null);

  return (
    <Sheet id="servicos" labelledBy="servicos-title" next="#cases">
      <div className="container">
        <MonoBar left="Serviços" center="001 — 003" right="E-commerce · Desenvolvimento" />

        <div className="section-intro reveal">
          <TwoTone id="servicos-title" lines={servicesIntro.title} className="display-md" />
          <p>{servicesIntro.text}</p>
        </div>

        <ol className="services">
          {services.map((s, i) => (
            <li key={s.slug} className="service reveal" style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="service-top">
                <span className="mono">{String(i + 1).padStart(3, '0')}</span>{' '}
                <span className="mono service-unit">{s.unit}</span>
              </div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-text">{s.text}</p>
              <div className="service-media">
                <img src={s.image.src} alt={s.image.alt} loading="lazy" decoding="async" width={1600} height={1000} />
              </div>
              <ul className="service-items">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              {/* O botão cobre o cartão inteiro (::after), então clicar em qualquer ponto abre a prévia. */}
              <Button
                type="button"
                variant="outline"
                icon={<ArrowIcon />}
                className="service-open"
                aria-label={`Ver detalhes: ${s.title}`}
                onClick={() => setOpen(s)}
              >
                Ver detalhes
              </Button>
            </li>
          ))}
        </ol>
      </div>

      <ServiceModal item={open} onClose={() => setOpen(null)} />
    </Sheet>
  );
}
