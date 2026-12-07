import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageCircle, Package, ShieldCheck, Truck } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../data/products';
import { buildWhatsAppUrl } from '../data/business';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');

  useEffect(() => {
    setActiveImage(product.images[0]);
    setSelectedColor(product.colors[0]?.name || '');
    setSelectedSize(product.sizes[0] || '');
  }, [product]);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  ).slice(0, 4);

  const waMessage = `Hello Punyoday Bangles, I would like to enquire about wholesale pricing & bulk order for:
• Product: ${product.name}
• SKU: ${product.sku}
• Preferred Color: ${selectedColor}
• Preferred Size: ${selectedSize}
• MOQ: ${product.moq}`;

  return (
    <>
      <SEOHead title={product.name} description={product.description} />

      <section className="section-pad section-cream" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          <div style={{ marginBottom: '1.75rem' }}>
            <Link
              to={`/collections?category=${product.categoryId}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                color: 'var(--maroon)',
                fontWeight: 600,
                fontSize: '0.92rem',
              }}
            >
              <ArrowLeft size={16} /> Back to {product.category}
            </Link>
          </div>

          <div className="detail-layout">
            {/* Image Gallery */}
            <div>
              <div className="gallery-main">
                <img src={activeImage} alt={product.name} />
              </div>
              {product.images.length > 1 && (
                <div className="gallery-thumbs">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`gallery-thumb ${activeImage === img ? 'active' : ''}`}
                      onClick={() => setActiveImage(img)}
                      aria-label={`View image ${idx + 1}`}
                    >
                      <img src={img} alt={`${product.name} view ${idx + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Details */}
            <div className="form-card" style={{ padding: '2rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  marginBottom: '0.5rem',
                }}
              >
                <span className="product-cat" style={{ marginBottom: 0 }}>
                  {product.category}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                  SKU: {product.sku}
                </span>
              </div>

              <h1 style={{ fontSize: 'clamp(1.9rem, 3vw, 2.5rem)', marginBottom: '0.75rem' }}>
                {product.name}
              </h1>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  gap: '1rem',
                  padding: '1rem 1.25rem',
                  background: 'var(--cream)',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--gold-border)',
                  marginBottom: '1.25rem',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--maroon)' }}>
                  {product.wholesalePrice}
                </span>
                <span style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  MOQ: <strong>{product.moq}</strong>
                </span>
              </div>

              <p style={{ color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                {product.description}
              </p>

              {/* Available Colors */}
              <div style={{ marginBottom: '1.35rem' }}>
                <div className="form-label" style={{ marginBottom: '0.5rem' }}>
                  Available Colors:{' '}
                  <span style={{ fontWeight: 500, color: 'var(--ink-muted)' }}>{selectedColor}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      className={`color-chip ${selectedColor === color.name ? 'active' : ''}`}
                      onClick={() => setSelectedColor(color.name)}
                    >
                      <span
                        className="swatch-dot"
                        style={{ backgroundColor: color.hex, width: 14, height: 14 }}
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Available Sizes */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div className="form-label" style={{ marginBottom: '0.5rem' }}>
                  Available Sizes (Indian Bangle Scale):
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`size-chip ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material & Dispatch */}
              <div
                style={{
                  display: 'grid',
                  gap: '0.55rem',
                  padding: '1rem 0',
                  borderTop: '1px solid var(--border-subtle)',
                  borderBottom: '1px solid var(--border-subtle)',
                  marginBottom: '1.5rem',
                  fontSize: '0.88rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <CheckCircle2 size={16} style={{ color: 'var(--maroon)' }} />
                  <span>
                    <strong>Material:</strong> {product.material}
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Package size={16} style={{ color: 'var(--maroon)' }} />
                  <span>
                    <strong>Packaging:</strong> Individual retail box inside 5-ply master carton
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Truck size={16} style={{ color: 'var(--maroon)' }} />
                  <span>
                    <strong>Dispatch:</strong> Within 48 hours from Pali, Rajasthan
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <ShieldCheck size={16} style={{ color: 'var(--maroon)' }} />
                  <span>
                    <strong>GST Billing:</strong> 100% GST invoice &amp; transport bilty provided
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ flex: 1 }}
                >
                  <MessageCircle size={18} />
                  WhatsApp Enquiry
                </a>
                <Link
                  to={`/wholesale?product=${encodeURIComponent(product.name)}&category=${encodeURIComponent(product.category)}`}
                  className="btn btn-maroon"
                  style={{ flex: 1 }}
                >
                  {product.priceType === 'request' ? 'Request Wholesale Price' : 'Bulk Order Quote'}
                </Link>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <div style={{ marginTop: '4.5rem' }}>
              <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
                More in {product.category}
              </h2>
              <div className="grid-4">
                {relatedProducts.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
