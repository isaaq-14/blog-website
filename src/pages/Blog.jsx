import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

export default function Blog() {
  return (
    <div className="container">
      {/* Blog Section */}
      <section className="blog-section">
        <h2 className="section-title">
          Blogs
        </h2>
        <div className="post-list">
          {posts.map(post => (
            <article key={post.id} className="post-card">
              <h3 className="post-title">
                <Link to={`/post/${post.slug}`}>{post.title}</Link>
              </h3>
              <small className="post-date">{post.date}</small>
              <p className="post-excerpt">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}