import { useRef } from 'react';
import { useParams } from 'react-router-dom';
import { Contact } from '../components/Contact';
import { ArrowIcon, CheckIcon, WhatsAppIcon } from '../components/Icons';
import { serviceUrl } from '../components/Services';
import { LinkButton, MonoBar, Sheet, TwoTone } from '../components/ui';
import { cases, services, whatsappLink } from '../data/content';
import { usePageTitle } from '../hooks/usePageTitle';
import { DetailHero, NextLink, RelatedCases, useDetailMotion } from './detail';
import { NotFound } from './NotFound';

export function ServicePage() {
  const { slug = '' } = useParams();
  const root = useRef<HTMLElement>(null);
  const index = services.findIndex((s) => s.slug === slug);
  const s = services[index];
  usePageTitle(s ? s.title : 'Página não encontrada');
  useDetailMotion(root, slug);

  if (!s) return <NotFound />;

  const num = String(index + 1).padStart(3, '0');
  const next = services[(index + 1) % services.length];
  const related = s.related.map((r) => cases.find((c) => c.slug === r)).filter((c) => !!c);

  return (
    <article ref={root} className="detail" key={slug}>
      <DetailHero
        crumbs={[{ label: 'Início', href: '/' }, { label: 'Serviços', href: '/#servicos' }, { label: s.title }]}
        kicker={`${num} · ${s.unit}`}
        title={s.title}
        side={
          <>
            <p className="dhero-lead">{s.text}</p>
            <div className="dhero-actions">
              <LinkButton href={whatsappLink(s.message)} icon={<WhatsAppIcon size={18} />} size="lg" variant="solid">
                {s.cta}
              </LinkButton>
              <LinkButton href="/#planos" variant="outline" size="lg">
                Ver planos
              </LinkButton>
            </div>
          </>
        }
        media={<img src={s.image.src} alt={s.image.alt} width={1600} height={1000} decoding="async" />}
      />

      <Sheet id="detalhes" labelledBy="detalhes-title" next="#como-funciona">
        <div className="container">
          <MonoBar left="Serviço" center={num} right={s.unit} />

          <div className="d-overview">
            <TwoTone id="detalhes-title" lines={['O que fazemos', 'por você.']} className="display-md reveal" />
            <div className="d-text reveal">
              {s.overview.map((p, i) => (
                <p key={p} className={i === 0 ? 'd-lead' : ''}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className="d-block">
            <h2 className="mono d-label reveal">O que está incluso</h2>
            <ol className="d-list">
              {s.items.map((it, i) => (
                <li key={it} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {it}
                </li>
              ))}
            </ol>
          </div>

          <div id="como-funciona" className="d-block">
            <h2 className="mono d-label reveal">Como funciona</h2>
            <ol className="d-steps">
              {s.steps.map((st, i) => (
                <li key={st.title} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
                  <span className="d-step-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="d-block d-forwho">
            <h2 className="mono d-label reveal">Para quem é</h2>
            <ul className="check-list d-check reveal">
              {s.forWho.map((w) => (
                <li key={w}>
                  <CheckIcon size={14} />
                  {w}
                </li>
              ))}
            </ul>
            <div className="d-cta reveal">
              <p>Quer saber se faz sentido para a sua empresa? A primeira conversa é gratuita.</p>
              <LinkButton href={whatsappLink(s.message)} icon={<ArrowIcon />}>
                {s.cta}
              </LinkButton>
            </div>
          </div>
        </div>
      </Sheet>

      <RelatedCases title="Trabalhos deste serviço" items={related} />
      <NextLink label="Próximo serviço" title={next.title} href={serviceUrl(next.slug)} />
      <Contact />
    </article>
  );
}
