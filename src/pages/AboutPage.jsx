import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Factory, MapPin, ShieldCheck, Truck } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import SectionHeader from '../components/SectionHeader';
import { BUSINESS_INFO } from '../data/business';

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Us — Bangle Manufacturer in Pali, Rajasthan"
        description="Learn about Punyoday Bangles, a trusted plastic and traditional Rajasthani bangle manufacturer and wholesale supplier in Pali, Rajasthan."
      />

      <section className="page-banner">
        <div className="container">
          <h1>Our Heritage &amp; Craftsmanship</h1>
          <p>
            Rooted in Pali, Rajasthan — blending traditional Marwari artistry with precision
            modern plastic bangle manufacturing.
          </p>
        </div>
      </section>

      <section className="section-pad section-cream">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div
            style={{
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              border: '2px solid var(--gold-border)',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <img
              src="/images/about-craft.jpg"
              alt="Punyoday Bangles Craftsmanship in Pali, Rajasthan"
              style={{ width: '100%', aspectRatio: '4 / 3', objectFit: 'cover' }}
            />
          </div>

          <div>
            <div className="section-eyebrow" style={{ justifyContent: 'flex-start' }}>
              Since 2004 • Pali, Rajasthan
            </div>
            <h2 className="section-title" style={{ marginBottom: '1rem' }}>
              A Legacy of Quality, Scale &amp; Indian Tradition
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginBottom: '1rem' }}>
              Founded in the heart of Pali, Rajasthan—India’s renowned hub for traditional
              bangles and textiles—<strong>Punyoday Bangles</strong> has grown into a premier
              manufacturer and wholesale supplier of Plastic Bangles, Lakh Bangles, Kashmiri
              Bangles, and Bridal Rajasthani Chooda sets.
            </p>
            <p style={{ color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
              We combine high-capacity precision moulding for unbreakable virgin-polymer plastic
              bangles with skilled local karigars who hand-finish kundan, mirror, and meenakari
              details. Every box that leaves our Pali factory is inspected for gloss, accurate
              sizing (2.2 to 2.10), and crack-free transit.
            </p>

            <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '2rem' }}>
              {[
                'Direct factory manufacturing unit in Industrial Area Phase II, Pali',
                '100% virgin-grade polymer for superior shine & durability',
                'Supplying 1,400+ wholesalers, retailers & resellers across 24+ states',
                'Dedicated festive & wedding season collections launched every quarter',
              ].map((point) => (
                <div
                  key={point}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontWeight: 500 }}
                >
                  <CheckCircle2 size={18} style={{ color: 'var(--maroon)', flexShrink: 0 }} />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/collections" className="btn btn-maroon">
                View Collections
              </Link>
              <Link to="/wholesale" className="btn btn-outline-maroon">
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad section-white">
        <div className="container">
          <SectionHeader
            eyebrow="Manufacturing Standards"
            title="Built for Wholesale Reliability"
            subtitle="From raw material selection to master-carton dispatch, every step is engineered for our B2B partners."
          />
          <div className="grid-4">
            {[
              {
                icon: Factory,
                title: 'In-House Production',
                desc: 'Modern moulding & finishing lines in Pali ensure steady stock even during peak wedding & festival rushes.',
              },
              {
                icon: ShieldCheck,
                title: 'Strict Quality Control',
                desc: 'Three-stage inspection for smooth inner edges, uniform color matching, and stone adhesion.',
              },
              {
                icon: Award,
                title: 'Heritage Designs',
                desc: 'Authentic Rajasthani motifs fused with contemporary pastel & AD-stone trends.',
              },
              {
                icon: Truck,
                title: 'Pan-India Logistics',
                desc: 'Shock-proof corrugated cartons dispatched via trusted transport & courier partners nationwide.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  style={{
                    background: 'var(--cream)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.75rem',
                  }}
                >
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 12,
                      background: 'var(--maroon)',
                      color: 'var(--gold-bright)',
                      display: 'grid',
                      placeItems: 'center',
                      marginBottom: '1rem',
                    }}
                  >
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.45rem' }}>{card.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad section-maroon" style={{ textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <MapPin size={32} style={{ color: 'var(--gold-bright)', margin: '0 auto 0.75rem' }} />
          <h2 style={{ fontSize: '2.3rem', marginBottom: '0.75rem' }}>
            Visit Our Pali Factory &amp; Showroom
          </h2>
          <p style={{ color: 'rgba(250,246,240,0.85)', marginBottom: '1.75rem' }}>
            {BUSINESS_INFO.location} — Wholesale buyers and distributors are welcome to inspect
            samples in person or request a video catalog walkthrough.
          </p>
          <Link to="/contact" className="btn btn-gold">
            Get Directions &amp; Contact
          </Link>
        </div>
      </section>
    </>
  );
}
