import { Link } from 'react-router-dom';
import { MessageCircle, Eye } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

export default function ProductCard({ product }) {
  const waMessage = `Hello Punyoday Bangles, I want wholesale pricing and availability for "${product.name}" (SKU: ${product.sku}).`;

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-img-wrap">
        <img src={product.images[0]} alt={product.name} loading="lazy" />
        {product.bestseller && <span className="product-tag">Bestseller</span>}
      </Link>

      <div className="product-body">
        <span className="product-cat">{product.category}</span>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <p className="product-desc">{product.description}</p>

        <div className="product-swatches" aria-label="Available colors">
          {product.colors.map((c) => (
            <span
              key={c.name}
              className="swatch-dot"
              style={{ backgroundColor: c.hex }}
              title={c.name}
            />
          ))}
          <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginLeft: '0.25rem' }}>
            Sizes: {product.sizes.join(', ')}
          </span>
        </div>

        <div className="product-meta-row">
          <span className="product-price">{product.wholesalePrice}</span>
          <span className="product-moq">MOQ: {product.moq}</span>
        </div>

        <div className="product-actions">
          <Link to={`/product/${product.id}`} className="btn btn-outline-maroon btn-sm">
            <Eye size={15} />
            Details
          </Link>
          <a
            href={buildWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <MessageCircle size={15} />
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}
