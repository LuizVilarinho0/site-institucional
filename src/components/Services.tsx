import { services } from '../data/content';
import { serviceUrl } from '../lib/urls';
import { ArrowIcon } from './Icons';
import { LinkButton, Sheet } from './ui';

/** Os serviços em linhas: foto, o que é e o que está incluso. */
export function Services() {
  return (
    <Sheet id="servicos" labelledBy="servicos-title">
      <div className="container">
        <h2 id="servicos-title" className="sr-only">
          Nossos serviços
        </h2>
        <ul className="srows">
          {services.map((s) => (
            <li key={s.slug} className="srow reveal">
              <a className="srow-photo" href={serviceUrl(s.slug)} tabIndex={-1} aria-hidden="true">
                <img src={s.image.src} alt="" loading="lazy" decoding="async" />
              </a>
              <div className="srow-main">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <LinkButton href={serviceUrl(s.slug)} variant="outline" icon={<ArrowIcon />}>
                  {`Ver ${s.title}`}
                </LinkButton>
              </div>
              <ul className="srow-items">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Sheet>
  );
}
