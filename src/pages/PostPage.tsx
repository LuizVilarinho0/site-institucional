import { useParams } from 'react-router-dom';
import { ArrowIcon, WhatsAppIcon } from '../components/Icons';
import { PostCard } from '../components/PostCard';
import { LinkButton } from '../components/ui';
import { formatDate, posts, readingTime, type PostBlock } from '../data/blog';
import { company, services, whatsappLink } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { absolute, notFoundMeta, postMeta } from '../lib/seo';
import { serviceUrl } from '../lib/urls';
import { rich } from './LegalPage';
import { NotFound } from './NotFound';

function Block({ block }: { block: PostBlock }) {
  if (typeof block === 'string') return <p>{rich(block)}</p>;
  if ('h' in block) return <h2>{block.h}</h2>;
  if ('note' in block) return <p className="post-note">{block.note}</p>;
  return (
    <ul>
      {block.list.map((item) => (
        <li key={item}>{rich(item)}</li>
      ))}
    </ul>
  );
}

export function PostPage() {
  const { slug = '' } = useParams();
  const post = posts.find((p) => p.slug === slug);
  usePageMeta(postMeta(slug) ?? notFoundMeta(`/blog/${slug}/`));
  if (!post) return <NotFound />;

  const service = services.find((s) => s.slug === post.service.slug)!;
  const same = posts.filter((p) => p !== post && p.topic === post.topic);
  const others = [...same, ...posts.filter((p) => p !== post && p.topic !== post.topic)].slice(0, 3);
  // Dados para o Google entender que é um artigo.
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    inLanguage: 'pt-BR',
    image: absolute(__SITE_URL__, post.image.src),
    mainEntityOfPage: absolute(__SITE_URL__, postMeta(slug)!.path),
    author: { '@type': 'Organization', name: company.name, url: absolute(__SITE_URL__, '/') },
    publisher: { '@id': `${absolute(__SITE_URL__, '/')}#empresa` },
  };

  return (
    <>
      <article className="post" key={slug}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <header className="container post-head">
          <a className="post-back" href="/blog/">
            Blog
          </a>
          <h1>{post.title}</h1>
          <p className="post-meta">
            <span>{post.topic}</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>{readingTime(post)} min de leitura</span>
          </p>
        </header>
        <div className="container post-body">
          <div className="legal-text">
            <img className="post-photo" src={post.image.src} alt={post.image.alt} {...{ fetchpriority: 'high' }} />
            <p className="post-short">
              <strong>Resumo.</strong> {post.short}
            </p>
            {post.body.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
          <aside className="post-aside" data-tone="dark">
            <h2>{post.service.label}</h2>
            <p>A primeira conversa é gratuita.</p>
            <LinkButton href={whatsappLink(service.message)} icon={<WhatsAppIcon size={18} />} variant="light">
              Chamar no WhatsApp
            </LinkButton>
            <a href={serviceUrl(service.slug)}>
              Ver o serviço <ArrowIcon size={14} />
            </a>
          </aside>
        </div>
      </article>
      <section className="blog container" aria-labelledby="mais-title">
        <h2 id="mais-title" className="two-tone display-md">
          Continue lendo
        </h2>
        <ul className="post-grid">
          {others.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} as="h3" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
