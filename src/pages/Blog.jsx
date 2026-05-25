import { useState } from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

export default function Blog() {
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  // Calculate the current posts to display
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

  // Calculate total pages
  const totalPages = Math.ceil(posts.length / postsPerPage);

  // Function to change page
  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Optional: Scroll back to the top of the blog section when clicking a new page
    window.scrollTo({ top: document.querySelector('.blog-section').offsetTop, behavior: 'smooth' });
  };

  return (
    <div className="container">

      {/* Blog Section */}
      <section className="blog-section">
        <h2 className="section-title">
          Blogs
        </h2>
        
        {/* Render only the sliced currentPosts */}
        <div className="post-list">
          {currentPosts.map(post => (
            <article key={post.id} className="post-card">
              <h3 className="post-title">
                <Link to={`/post/${post.slug}`}>{post.title}</Link>
              </h3>
              <small className="post-date">{post.date}</small>
              <p className="post-excerpt">{post.excerpt}</p>
            </article>
          ))}
        </div>

        {/* Pagination UI - Only renders if there is more than 1 page */}
        {totalPages > 1 && (
          <div className="pagination">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
              <button
                key={number}
                onClick={() => paginate(number)}
                className={`pagination-btn ${currentPage === number ? 'active' : ''}`}
              >
                {number}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}