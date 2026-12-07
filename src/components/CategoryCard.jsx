import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CategoryCard({ category }) {
  return (
    <article className="category-card">
      <div className="category-img-wrap">
        <img src={category.image} alt={category.name} loading="lazy" />
        <span className="category-badge">{category.badge}</span>
      </div>
      <div className="category-body">
        <h3 className="category-title">{category.name}</h3>
        <p className="category-desc">{category.shortDesc}</p>
        <div className="category-footer">
          <span className="category-moq">MOQ: {category.moq}</span>
          <Link to={`/collections?category=${category.id}`} className="category-link">
            View Collection <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
