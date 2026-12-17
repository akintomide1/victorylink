import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
export function ArticleCard({ article }) {
  return (
    <article className="article-card" data-tilt>
      <Link to={`#`} className="article-card__image"> {/* /news/${article.slug} */ }
        <img src={article.image} alt="" loading="lazy" />
      </Link>
      <div className="article-card__body">
        <div className="article-meta">
          {article.category} <span>·</span> {article.date}
        </div>
        <h3>
          <Link to={`#`}>{article.title}</Link> {/* /news/${article.slug} */}
        </h3>
        <p>{article.excerpt}</p>
        <Link className="text-link" to={`#`}> {/* /news/${article.slug} */}
          Read article <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
