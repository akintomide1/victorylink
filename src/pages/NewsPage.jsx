import { usePageMotion } from "../hooks/usePageMotion";
import { PageBanner } from "../components/common/PageBanner";
import { SectionHeading } from "../components/common/SectionHeading";
import { ArticleCard } from "../components/common/ArticleCard";
import { articles } from "../data/site";
export function NewsPage() {
  const ref = usePageMotion();
  return (
    <div ref={ref}>
      <PageBanner
        title="News & Insights"
        subtitle="Ideas and resources for families, caregivers and inclusive communities."
        image="https://images.unsplash.com/photo-1516307365426-bea591f05011?auto=format&fit=crop&w=1800&q=85"
      />
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="THE VICTORYLINK JOURNAL"
            title="Stories, guidance and fresh perspectives"
            text="Explore articles about person-centered support, family partnership and community inclusion."
          />
          <div className="article-grid article-grid--news" data-stagger>
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
