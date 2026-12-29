import { useState } from 'react';
import { Tabs } from '../components/demos/Tabs';
import { PageHead } from '../components/PageHead';
import { PostCard } from '../components/PostCard';
import { posts, type Post } from '../data/blog';
import { usePageMeta } from '../hooks/usePageMeta';
import { blogMeta } from '../lib/seo';

type Topic = Post['topic'] | 'Todos';
const TOPICS: Topic[] = ['Todos', ...new Set(posts.map((p) => p.topic))];

export function BlogPage() {
  usePageMeta(blogMeta);
  const [topic, setTopic] = useState<Topic>('Todos');
  return (
    <>
      <PageHead lines={['Dúvidas comuns,', 'resposta direta.']} lead="Preço, Full, anúncios, Google e sistemas: o que quem vende online mais precisa saber, com conta feita e sem enrolação." />
      <section className="blog container" aria-label="Textos do blog">
        <Tabs label="Assunto" options={TOPICS.map((t) => ({ id: t, label: t }))} value={topic} onChange={setTopic} />
        <ul className="post-grid" aria-live="polite">
          {posts
            .filter((p) => topic === 'Todos' || p.topic === topic)
            .map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
        </ul>
      </section>
    </>
  );
}
