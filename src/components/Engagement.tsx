import { useEffect, useRef, useState } from 'react';
import { pricing, whatsappLink } from '../data/content';
import { CheckIcon } from './Icons';
import { LinkButton, MonoBar, Sheet, TwoTone } from './ui';

export function Engagement() {
  const [tab, setTab] = useState<(typeof pricing)[number]['id']>('commerce');
  const current = pricing.find((p) => p.id === tab) ?? pricing[0];
  const rowRef = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState(0);

  // No celular os planos ficam lado a lado e deslizam; os pontos mostram qual está à vista.
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    row.scrollTo({ left: 0 });
    setSlide(0);
    const onScroll = () => {
      const card = row.querySelector<HTMLElement>('.plan');
      if (!card) return;
      setSlide(Math.round(row.scrollLeft / (card.offsetWidth + 12)));
    };
    row.addEventListener('scroll', onScroll, { passive: true });
    return () => row.removeEventListener('scroll', onScroll);
  }, [tab]);

  const goTo = (i: number) => {
    const cards = rowRef.current?.querySelectorAll<HTMLElement>('.plan');
    if (!cards?.[i]) return;
    rowRef.current!.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
  };

  return (
    <Sheet id="planos" labelledBy="planos-title" next="#calculadora">
      <div className="container">
        <MonoBar left="Planos" center="Investimento" right="Orçamento sem compromisso" />

        <div className="section-intro reveal">
          <TwoTone id="planos-title" lines={['Escopo claro.', 'Orçamento sob medida.']} className="display-md" />
          <p>
            Cada proposta considera o número de canais, o tamanho do catálogo e a complexidade do projeto. Conte o seu
            cenário e enviamos o orçamento sem compromisso.
          </p>
          <div className="pills pills--light" role="tablist" aria-label="Unidade">
            {pricing.map((p) => (
              <button
                key={p.id}
                id={`tab-${p.id}`}
                type="button"
                role="tab"
                aria-selected={tab === p.id}
                aria-controls={`panel-${p.id}`}
                className={`pill ${tab === p.id ? 'is-active' : ''}`}
                onClick={() => setTab(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div id={`panel-${current.id}`} role="tabpanel" aria-labelledby={`tab-${current.id}`} key={current.id}>
          <div className="plans" ref={rowRef}>
            {current.plans.map((plan, i) => (
              <article
                key={plan.name}
                className={`plan ${plan.featured ? 'is-featured' : ''}`}
                style={{ animationDelay: `${i * 70}ms` }}
              >
                <div className="plan-top">
                  <span className="mono">{String(i + 1).padStart(3, '0')}</span>{' '}
                  {plan.featured && <span className="plan-flag">Recomendado</span>}
                </div>
                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-for">{plan.forWho}</p>

                <div className="plan-price">
                  <strong>{plan.quote}</strong>
                  <span className="mono plan-period">{plan.billing}</span>
                </div>

                <ul className="check-list">
                  {plan.includes.map((item) => (
                    <li key={item}>
                      <CheckIcon size={14} />
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="mono plan-sla">{plan.sla}</p>

                <LinkButton
                  href={whatsappLink(plan.message)}
                  variant={plan.featured ? 'solid' : 'dark'}
                  className="btn--block"
                >
                  {plan.cta}
                </LinkButton>
              </article>
            ))}
          </div>
          <div className="plans-dots" aria-hidden="true">
            {current.plans.map((plan, i) => (
              <button
                key={plan.name}
                type="button"
                tabIndex={-1}
                className={i === slide ? 'is-active' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <p className="plans-note">{current.note}</p>
          <p className="plans-note">
            <a href="/servicos/trafego-pago/">Tráfego pago</a> e <a href="/servicos/seo/">SEO</a> têm orçamento próprio: contrate sozinhos ou junto
            de um plano ou de um site novo.
          </p>
        </div>
      </div>
    </Sheet>
  );
}
