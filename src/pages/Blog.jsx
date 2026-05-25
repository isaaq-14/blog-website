import { useState } from 'react';
import { Link } from 'react-router-dom';
import { posts } from '../data/posts';

export default function Blog() {
  // Reverse the posts array so the highest ID / newest post is first
  const sortedPosts = [...posts].reverse();

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  // Calculate the current posts to display from the sorted array
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = sortedPosts.slice(indexOfFirstPost, indexOfLastPost);

  // Calculate total pages based on the sorted array
  const totalPages = Math.ceil(sortedPosts.length / postsPerPage);

  // Function to change page
  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: document.querySelector('.blog-section').offsetTop, behavior: 'smooth' });
  };

  return (
    <div className="container">
      {/* Blog Section */}
      <section className="blog-section">
        <h2 className="section-title">
          Blogs
        </h2>
        
        {/* Render the correctly sorted currentPosts */}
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

        {/* Pagination UI */}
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