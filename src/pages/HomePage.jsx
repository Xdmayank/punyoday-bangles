import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Factory,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SectionHeader from '../components/SectionHeader';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import { BUSINESS_INFO, WHY_CHOOSE_US, buildWhatsAppUrl } from '../data/business';
import { CATEGORIES, PRODUCTS, TESTIMONIALS } from '../data/products';

const FEATURE_ICONS = {
  'direct-manufacturer': Factory,
  'unmatched-quality': ShieldCheck,
  'pan-india-dispatch': Truck,
  'custom-assortment': PackageCheck,
};

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const bestSellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);

  return (
    <>
      <SEOHead
        title="Home — Manufacturer & Wholesale Bangle Supplier"
        description="Punyoday Bangles in Pali, Rajasthan: Manufacturer and wholesale supplier of Plastic Bangles, Lakh Bangles, Kashmiri, Designer & Traditional Rajasthani Bangles."
      />

      {/* Hero Section */}
      <section className="hero">
        <img
          src="/images/hero-bangles.jpg"
          alt="Punyoday Bangles Royal Collection"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />

        <div className="container hero-grid fade-up">
          <div>
            <div className="hero-badge">
              <Sparkles size={14} /> Pali, Rajasthan • Direct Factory Wholesale
            </div>
            <h1 className="hero-title">
              Tradition in Every Bangle, <span>Elegance</span> in Every Design.
            </h1>
            <p className="hero-subtitle">
              Discover Beautiful Bangle Collections Crafted for Every Occasion. Premier
              manufacturer and pan-India wholesale supplier of high-gloss plastic, lakh,
              kashmiri, and bridal Rajasthani bangles.
            </p>

            <div className="hero-cta-group">
              <Link to="/collections" className="btn btn-gold">
                Shop Collection <ArrowRight size={18} />
              </Link>
              <Link to="/wholesale" className="btn btn-outline-gold">
                Wholesale Enquiry
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <div className="hero-stat-num">{BUSINESS_INFO.yearsExperience}</div>
                <div className="hero-stat-label">Years Manufacturing</div>
              </div>
              <div>
                <div className="hero-stat-num">{BUSINESS_INFO.retailPartners}</div>
                <div className="hero-stat-label">Wholesale Partners</div>
              </div>
              <div>
                <div className="hero-stat-num">{BUSINESS_INFO.designsCount}</div>
                <div className="hero-stat-label">Active Designs</div>
              </div>
            </div>
          </div>

          <div className="hero-showcase-card">
            <img
              src="/images/cat-designer.jpg"
              alt="Royal Bridal & Plastic Bangle Craftsmanship"
              className="hero-showcase-img"
            />
            <div className="hero-showcase-caption">
              <div>
                <strong style={{ color: '#E2BE72', display: 'block' }}>
                  2026 Bridal &amp; Festive Catalog
                </strong>
                <span>Direct Pali Factory Rates • Pan-India Dispatch</span>
              </div>
              <Link to="/collections" className="btn btn-gold btn-sm">
                Explore
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section-pad section-cream">
        <div className="container">
          <SectionHeader
            eyebrow="8 Signature Categories"
            title="Curated Bangle Collections"
            subtitle="From high-volume virgin plastic bangles to royal Rajasthani lakh and bridal kundan sets—built for Indian wholesalers and retailers."
          />
          <div className="grid-4">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-pad section-white">
        <div className="container">
          <SectionHeader
            eyebrow="Wholesale Showcase"
            title="Featured Products"
            subtitle="Handpicked fast-moving designs ready for bulk box dispatch across India."
          />
          <div className="grid-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.75rem' }}>
            <Link to="/collections" className="btn btn-maroon">
              Explore Full Catalog <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Punyoday Bangles */}
      <section className="section-pad section-maroon">
        <div className="container">
          <SectionHeader
            eyebrow="The Punyoday Advantage"
            title="Why Choose Punyoday Bangles"
            subtitle="Partner directly with Pali’s trusted bangle manufacturer for unmatched margins, finish consistency, and timely bulk delivery."
          />
          <div className="grid-4">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = FEATURE_ICONS[item.id] || Award;
              return (
                <div key={item.id} className="feature-card">
                  <div className="feature-icon">
                    <Icon size={24} />
                  </div>
                  <div className="feature-metric">{item.metric}</div>
                  <h3 className="feature-title">{item.title}</h3>
                  <p className="feature-desc">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Best-Selling Collections */}
      <section className="section-pad section-warm">
        <div className="container">
          <SectionHeader
            eyebrow="Retailer Favorites"
            title="Best-Selling Collections"
            subtitle="Top re-ordered designs trusted by leading jewellery emporiums and wholesale distributors."
          />
          <div className="grid-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-pad section-white">
        <div className="container">
          <SectionHeader
            eyebrow="Trusted Across 24+ States"
            title="What Our Wholesale Partners Say"
            subtitle="Long-standing relationships built on quality, honest pricing, and dependable dispatch."
          />
          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <article key={t.id} className="testimonial-card">
                <div className="stars-row" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={17} fill="#C99E4C" stroke="#C99E4C" />
                  ))}
                </div>
                <p className="testimonial-quote">“{t.quote}”</p>
                <div className="testimonial-author">
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-meta">
                    {t.business} • {t.location}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Wholesale CTA */}
      <section className="section-pad section-cream">
        <div className="container">
          <div
            className="section-maroon"
            style={{
              borderRadius: 'var(--radius-lg)',
              padding: '3.5rem 2.5rem',
              border: '1px solid var(--gold-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '2rem',
            }}
          >
            <div style={{ maxWidth: '620px' }}>
              <span
                style={{
                  color: 'var(--gold-bright)',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                }}
              >
                Bulk Orders &amp; Dealership
              </span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', margin: '0.5rem 0 0.75rem' }}>
                Ready to Stock Your Store with Punyoday Bangles?
              </h2>
              <p style={{ color: 'rgba(250, 246, 240, 0.85)' }}>
                Get factory-direct wholesale rate cards, latest 2026 PDF catalog, and custom box
                assortments delivered directly from Pali, Rajasthan.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/wholesale" className="btn btn-gold">
                Submit Wholesale Enquiry
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hello Punyoday Bangles, please share your latest wholesale price list and catalog.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
