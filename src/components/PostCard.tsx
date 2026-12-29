import { readingTime, type Post } from '../data/blog';
import { postUrl } from '../lib/urls';

export function PostCard({ post, as: Title = 'h2' }: { post: Post; as?: 'h2' | 'h3' }) {
  return (
    <a className="post-card" href={postUrl(post.slug)}>
      <div className="post-cover">
        <img src={post.image.src} alt="" loading="lazy" decoding="async" />
      </div>
      <p className="post-meta">
        <span>{post.topic}</span>
        <span>{readingTime(post)} min de leitura</span>
      </p>
      <Title className="post-title">{post.title}</Title>
      <p className="post-desc">{post.description}</p>
    </a>
  );
}
