import { useRef } from 'react';
import { useParams } from 'react-router-dom';
import { CaseCover } from '../components/CaseCover';
import { Contact } from '../components/Contact';
import { ArrowIcon, WhatsAppIcon } from '../components/Icons';
import { caseUrl } from '../components/Results';
import { ProductShowcase, ProductStage } from '../components/ProductShowcase';
import { SalesHero } from '../components/SalesHero';
import { AwhStory } from '../components/AwhStory';
import { CrmStory } from '../components/CrmStory';
import { LinkButton, MonoBar, Sheet } from '../components/ui';
import { cases, messages, whatsappLink } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { caseMeta, notFoundMeta } from '../lib/seo';
import { DetailHero, NextLink, RelatedCases, unitLabel, useDetailMotion } from './detail';
import { NotFound } from './NotFound';

/** Cena animada de cada produto com página de venda. */
const STORIES: Record<string, () => JSX.Element> = { 'kairos-awh': AwhStory, 'kairos-crm': CrmStory };

export function CasePage() {
  const { slug = '' } = useParams();
  const root = useRef<HTMLElement>(null);
  const index = cases.findIndex((c) => c.slug === slug);
  const c = cases[index];
  usePageMeta(caseMeta(slug) ?? notFoundMeta(`/trabalhos/${slug}/`));
  useDetailMotion(root, slug);

  if (!c) return <NotFound />;

  const next = cases[(index + 1) % cases.length];
  // Outros trabalhos: primeiro os da mesma unidade.
  const others = [...cases.filter((o) => o.unit === c.unit), ...cases.filter((o) => o.unit !== c.unit)]
    .filter((o) => o.slug !== c.slug && o.slug !== next.slug)
    .slice(0, 3);
  const message = c.unit === 'commerce' ? messages.diagnostico : messages.tecnologia;

  // Produto com página de venda: promessa, cena do problema e da solução, telas e planos. Sem ficha
  // técnica (período, papel, stack), que só interessa em trabalhos feitos para clientes.
  if (c.product?.sales && c.link) {
    const Scene = STORIES[c.slug];
    return (
      <article ref={root} className="detail detail--sales" key={slug}>
        <SalesHero product={c.product} cta={c.link} />
        {Scene && <Scene />}
        <div className="container">
          <ul className="outcomes">
            {c.product.sales.outcomes.map((o, i) => (
              <li key={o.title} className="reveal" style={{ transitionDelay: `${i * 70}ms` }}>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <ProductShowcase product={c.product} />
        <div id="outros">
          <RelatedCases title="Outros trabalhos" items={others} />
        </div>
        <NextLink label="Próximo trabalho" title={next.title} href={caseUrl(next.slug)} />
        <Contact />
      </article>
    );
  }

  return (
    <article ref={root} className="detail" key={slug}>
      <DetailHero
        crumbs={[{ label: 'Início', href: '/' }, { label: 'Cases', href: '/#cases' }, { label: c.title }]}
        kicker={`${unitLabel[c.unit]} · ${c.client}`}
        title={c.title}
        side={
          <>
            <p className="dhero-lead">{c.summary}</p>
            <dl className="dhero-facts">
              <div>
                <dt className="mono">Período</dt>
                <dd>{c.period}</dd>
              </div>
              <div>
                <dt className="mono">Papel</dt>
                <dd>{c.role}</dd>
              </div>
              {c.metric && (
                <div>
                  <dt className="mono">Resultado</dt>
                  <dd>
                    <strong>{c.metric.value}</strong> {c.metric.label}
                  </dd>
                </div>
              )}
            </dl>
            {c.link && (
              <div className="dhero-actions">
                <LinkButton href={c.link.href} icon={<ArrowIcon />} size="lg" variant="solid">
                  {c.link.label}
                </LinkButton>
                {c.link.note && <p className="dhero-note">{c.link.note}</p>}
              </div>
            )}
          </>
        }
        media={
          c.product ? (
            <ProductStage product={c.product} />
          ) : c.cover.kind === 'image' && c.cover.real ? (
            <CaseCover cover={c.cover} />
          ) : undefined
        }
      />

      <Sheet id="detalhes" labelledBy="detalhes-title" next={c.product ? '#tour' : '#outros'}>
        <div className="container">
          <MonoBar left="Case" center={c.period} right={unitLabel[c.unit]} />

          <div className="d-split">
            <section className="reveal" aria-labelledby="detalhes-title">
              <h2 id="detalhes-title" className="mono d-label">
                O desafio
              </h2>
              <p className="d-lead">{c.challenge}</p>
            </section>
            <section className="reveal" aria-labelledby="solucao-title">
              <h2 id="solucao-title" className="mono d-label">
                A solução
              </h2>
              <p className="d-lead">{c.approach}</p>
            </section>
          </div>

          {c.metric && (
            <div className="d-metric reveal">
              <strong>{c.metric.value}</strong>
              <span>{c.metric.label}</span>
            </div>
          )}

          <div className="d-block">
            <h2 className="mono d-label reveal">O que foi entregue</h2>
            <ol className="d-list">
              {c.delivered.map((it, i) => (
                <li key={it} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {it}
                </li>
              ))}
            </ol>
          </div>

          <div className="d-block d-forwho">
            <h2 className="mono d-label reveal">Stack e canais</h2>
            <ul className="chips reveal">
              {c.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="d-cta reveal">
              <p>Tem um desafio parecido? Conte o seu cenário e respondemos em até 1 dia útil.</p>
              <LinkButton href={whatsappLink(message)} icon={<WhatsAppIcon size={18} />}>
                Falar com a Kairos
              </LinkButton>
            </div>
          </div>
        </div>
      </Sheet>

      {c.product && <ProductShowcase product={c.product} />}

      <div id="outros">
        <RelatedCases title="Outros trabalhos" items={others} />
      </div>
      <NextLink label="Próximo trabalho" title={next.title} href={caseUrl(next.slug)} />
      <Contact />
    </article>
  );
}
