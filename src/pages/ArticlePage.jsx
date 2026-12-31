import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { articles } from "../data/site";
import { usePageMotion } from "../hooks/usePageMotion";
import { PageBanner } from "../components/common/PageBanner";
export function ArticlePage() {
  const { slug } = useParams();
  const ref = usePageMotion();
  const article = articles.find((a) => a.slug === slug);
  if (!article)
    return (
      <div className="section container">
        <h1>Article not found</h1>
        <Link to="/news">Back to news</Link>
      </div>
    );
  return (
    <div ref={ref}>
      <PageBanner
        title={article.title}
        subtitle={`${article.category} · ${article.date}`}
      />
      <article className="section article-detail container">
        <Link to="/news" className="back-link">
          <ArrowLeft size={16} /> All articles
        </Link>
        <img className="article-detail__image" src={article.image} alt="" />
        <div className="article-detail__body">
          <span className="eyebrow">
            {article.category} · {article.date}
          </span>
          <h2>{article.title}</h2>
          <p className="lead">{article.excerpt}</p>
          {article.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
