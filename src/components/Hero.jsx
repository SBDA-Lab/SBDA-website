import { Link } from "react-router-dom";
import "./Hero.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Blogsdata from "../data/Blogsdata";

const Hero = ({ heroData, setHeroCount, heroCount }) => {
  const latestPosts = [...Blogsdata]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  return (
    <div className="hero">
      <div className="hero-top-section">
        <Navbar className="navigation"></Navbar>
        <div className="hero-text">
          <p>{heroData.text1}</p>
          <p>{heroData.text2}</p>
        </div>

        <div className="hero-dot-play">
          <ul className="hero-dots">
            <li
              onClick={() => setHeroCount(0)}
              className={heroCount === 0 ? "hero-dot orange" : "hero-dot"}
            ></li>
            <li
              onClick={() => setHeroCount(1)}
              className={heroCount === 1 ? "hero-dot orange" : "hero-dot"}
            ></li>
            <li
              onClick={() => setHeroCount(2)}
              className={heroCount === 2 ? "hero-dot orange" : "hero-dot"}
            ></li>
          </ul>
        </div>
      </div>

      <section className="latest-news-section">
        <div className="latest-news-header">
          <p className="latest-news-subtitle">FROM OUR BLOG</p>
          <h2 className="latest-news-title">Latest News</h2>
        </div>

        <div className="latest-news-grid">
          {latestPosts.map((post) => (
            <article className="latest-news-card" key={post.id}>
              {post.image && (
                <div className="latest-news-img-wrap">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="latest-news-img"
                  />
                </div>
              )}
              <div className="latest-news-body">
                <div className="latest-news-meta">
                  <span className="latest-news-category">{post.category}</span>
                  <span className="latest-news-date">
                    {formatDate(post.date)}
                  </span>
                </div>
                <h3 className="latest-news-card-title">{post.title}</h3>
                <p className="latest-news-excerpt">{post.excerpt}</p>
                <Link to={`/blogs/${post.id}`} className="latest-news-link">
                  Read More &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="latest-news-footer">
          <Link to="/blogs" className="view-all-blogs-btn">
            View All Posts
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Hero;