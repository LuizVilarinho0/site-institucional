import { cases, founders, services, sites } from '../data/content';
import { posts } from '../data/blog';
import { caseUrl, serviceUrl } from '../lib/urls';
import { CaseCover } from './CaseCover';
import { ArrowIcon } from './Icons';
import { PostCard } from './PostCard';
import { ServiceArt } from './ServiceArt';
import { SiteFrame } from './SiteFrame';
import { LinkButton, Sheet, TwoTone } from './ui';

/** Página inicial: um cartão por serviço, com uma cena do serviço em uso. */
export function HomeServices() {
  return (
    <section className="hservices" aria-labelledby="hservices-title">
      <div className="container">
        <div className="section-intro reveal">
          <TwoTone id="hservices-title" lines={['O que fazemos.']} className="display-md" />
          <p>Da loja no marketplace ao anúncio, do site ao sistema da equipe. Contrate um serviço ou junte os que precisar.</p>
        </div>
        <ul className="scards">
          {services.map((s) => (
            <li key={s.slug} className="reveal">
              <a className="scard" href={serviceUrl(s.slug)}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="scard-go" aria-hidden="true">
                  <ArrowIcon size={20} />
                </span>
                <ServiceArt slug={s.slug} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Página inicial: quem está por trás, com o convite para a página Sobre nós. */
export function HomeStory() {
  return (
    <Sheet id="historia" labelledBy="historia-title">
      <div className="container hstory">
        <div className="hstory-faces reveal">
          {founders.map((f) => (
            <figure key={f.name}>
              <img src={f.photo} alt={f.alt} width={640} height={800} loading="lazy" decoding="async" />
              <figcaption>{f.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="hstory-text reveal">
          <TwoTone id="historia-title" lines={['Você fala com', 'quem faz.']} className="display-md" />
          <p>
            A ideia da Kairos nasceu em 2023, com o Luiz, dentro da rotina dos marketplaces. Em 2026, o Victor Hugo entrou na
            sociedade e ela virou empresa.
          </p>
          <p>A empresa fica em Ribeirão Preto e atende o Brasil todo. Quem conversa com você é quem cuida da sua loja, do seu site e do seu sistema.</p>
          <LinkButton href="/sobre/" icon={<ArrowIcon />} size="lg">
            Conhecer os sócios
          </LinkButton>
        </div>
      </div>
    </Sheet>
  );
}

/** Página inicial: os dois sistemas ao lado do site, que rola na moldura. */
export function HomeProjects() {
  const items = cases.filter((c) => !c.before);
  return (
    <section className="hprojects" aria-labelledby="hprojects-title">
      <div className="container">
        <div className="hsection-head reveal">
          <TwoTone id="hprojects-title" lines={['Feito por nós.']} className="display-md" />
          <LinkButton href="/projetos/" variant="outline" icon={<ArrowIcon />}>
            Ver todos os projetos
          </LinkButton>
        </div>
        <div className="hproj">
          <ul>
            {items.map((c) => (
              <li key={c.slug} className="reveal">
                <a className="rel-card" href={caseUrl(c.slug)}>
                  <div className="rel-cover">
                    <CaseCover cover={c.cover} />
                  </div>
                  <span className="rel-title">{c.title}</span>
                  <span className="rel-client">{c.client}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="hproj-site reveal">
            <SiteFrame site={sites[0]} device="desktop" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePosts() {
  return (
    <section className="hposts" aria-labelledby="hposts-title">
      <div className="container">
        <div className="hsection-head reveal">
          <TwoTone id="hposts-title" lines={['Dúvidas de quem', 'vende online.']} className="display-md" />
          <LinkButton href="/blog/" variant="outline" icon={<ArrowIcon />}>
            Ir para o blog
          </LinkButton>
        </div>
        <ul className="post-grid">
          {posts.slice(0, 3).map((p) => (
            <li key={p.slug} className="reveal">
              <PostCard post={p} as="h3" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
