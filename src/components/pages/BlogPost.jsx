import { useParams, Link } from "react-router-dom";
import Navbar from "../Navbar";
import Footer from "../Footer";
import Blogsdata from "../../data/Blogsdata";
import "./Blogs.css";

const BlogPost = () => {
  const { id } = useParams();
  const post = Blogsdata.find((item) => item.id === id);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  if (!post) {
    return (
      <div className="blog-post-page">
        <Navbar />
        <div className="blog-not-found">
          <h2>Post not found</h2>
          <Link to="/blogs" className="blog-back-link">
            &larr; Back to Blogs
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="blog-post-page">
      <Navbar />
      <article className="blog-article">
        <Link to="/blogs" className="blog-back-link">
          &larr; Back to Blogs
        </Link>

        <div className="blog-article-meta">
          <span className="blog-category">{post.category}</span>
          <span className="blog-date">{formatDate(post.date)}</span>
          <span className="blog-author">By {post.author}</span>
        </div>

        <h1 className="blog-article-title">{post.title}</h1>

        {post.image && (
          <img
            src={post.image}
            alt={post.title}
            className="blog-article-img"
          />
        )}

        <div className="blog-article-body">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        {post.externalLink && (
          <a
            href={post.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            className="blog-external-btn"
          >
            Read Full Resource &rarr;
          </a>
        )}
      </article>
      <Footer />
    </div>
  );
};

export default BlogPost;