import { useParams, Link } from 'react-router-dom';
import { posts } from '../data/posts';

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find(p => p.slug === slug);

  if (!post) return <h2>Post not found</h2>;

  return (
    <div>
      <Link to="/">← Back to Blog</Link>
      <h1 style={{ marginTop: '1rem' }}>{post.title}</h1>
      <small>{post.date}</small>
      <div style={{ marginTop: '2rem', lineHeight: '1.6' }}>
        {post.content}
      </div>
    </div>
  );
}