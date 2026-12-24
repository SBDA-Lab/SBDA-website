import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import Blogsdata from "../../data/Blogsdata";
import "./Blogs.css";

const Blogs = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const sortedBlogs = [...Blogsdata].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  const categories = ["All", ...new Set(Blogsdata.map((post) => post.category))];

  const filteredBlogs =
    selectedCategory === "All"
      ? sortedBlogs
      : sortedBlogs.filter((post) => post.category === selectedCategory);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  return (
    <div className="main-blog-container">
      <Navbar />
      <div className="blog-hero">
        <p>INSIGHTS &amp; UPDATES</p>
        <p>SYSTEMS BIOLOGY AND DATA ANALYTICS LAB</p>
        <h2 className="quote quote-part1">OUR LATEST</h2>
        <h2 className="quote quote-part2">BLOGS &amp; NEWS.</h2>
      </div>

      <div className="blog-content-section">
        <div className="blog-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`blog-filter-btn ${
                selectedCategory === cat ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="blog-grid">
          {filteredBlogs.map((post) => (
            <article className="blog-card" key={post.id}>
              {post.image && (
                <div className="blog-card-img-wrap">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="blog-card-img"
                  />
                </div>
              )}
              <div className="blog-card-body">
                <div className="blog-card-meta">
                  <span className="blog-category">{post.category}</span>
                  <span className="blog-date">{formatDate(post.date)}</span>
                </div>
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-excerpt">{post.excerpt}</p>
                <Link to={`/blogs/${post.id}`} className="blog-read-more">
                  Read More &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default Blogs;