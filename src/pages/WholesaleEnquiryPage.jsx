import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Send, ShieldCheck, Truck, Factory } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { CATEGORIES } from '../data/products';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export default function WholesaleEnquiryPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || CATEGORIES[0].name;
  const initialProduct = searchParams.get('product') || '';

  const [formData, setFormData] = useState({
    customerName: '',
    mobile: '',
    businessName: '',
    cityState: '',
    category: initialCategory,
    quantity: '',
    message: initialProduct
      ? `Please share wholesale rate card and availability for ${initialProduct}.`
      : '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const buildSummaryMessage = () => {
    return `Hello Punyoday Bangles (Pali, Rajasthan),
I am submitting a Wholesale Enquiry:
• Name: ${formData.customerName}
• Mobile: ${formData.mobile}
• Business / Shop: ${formData.businessName}
• City & State: ${formData.cityState}
• Product Category: ${formData.category}
• Required Quantity: ${formData.quantity}
• Message: ${formData.message || 'Please share wholesale catalog and rate card.'}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <SEOHead
        title="Wholesale Enquiry — Bulk Bangle Orders"
        description="Submit a wholesale bangle enquiry to Punyoday Bangles in Pali, Rajasthan. Direct factory pricing for retailers, distributors, and resellers across India."
      />

      <section className="page-banner">
        <div className="container">
          <h1>Wholesale Enquiry</h1>
          <p>
            Direct factory rates from Pali, Rajasthan for wholesalers, retail showrooms,
            distributors, and boutique resellers across India.
          </p>
        </div>
      </section>

      <section className="section-pad section-cream">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          {/* Left Benefits Column */}
          <div>
            <div className="section-eyebrow" style={{ justifyContent: 'flex-start' }}>
              B2B Wholesale Desk
            </div>
            <h2 className="section-title" style={{ marginBottom: '0.85rem' }}>
              Request Our 2026 Wholesale Rate Card
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginBottom: '2rem' }}>
              Fill out your shop details and required quantity to receive factory-direct quotes,
              MOQ slabs, and PDF catalogs directly on your WhatsApp or phone.
            </p>

            <div style={{ display: 'grid', gap: '1.15rem', marginBottom: '2rem' }}>
              {[
                {
                  icon: Factory,
                  title: 'Direct Pali Manufacturer Rates',
                  text: 'Save 18–30% compared to regional sub-dealers with direct factory billing.',
                },
                {
                  icon: Truck,
                  title: '48-Hour Pan-India Dispatch',
                  text: 'Safe corrugated master cartons shipped via VRL, TCI, Safexpress, or local transport.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Custom Size & Color Assortment',
                  text: 'Choose standard 2.2–2.10 size ratios or custom festive boxes for your market.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      padding: '1.1rem',
                      background: 'var(--white)',
                      borderRadius: 'var(--radius-md)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        background: 'var(--maroon)',
                        color: 'var(--gold-bright)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.18rem', marginBottom: '0.2rem' }}>{item.title}</h3>
                      <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: '1.35rem',
                borderRadius: 'var(--radius-md)',
                background: 'var(--maroon-deep)',
                color: 'var(--cream)',
                border: '1px solid var(--gold-border)',
              }}
            >
              <strong style={{ color: 'var(--gold-bright)', display: 'block', marginBottom: '0.35rem' }}>
                Prefer Instant WhatsApp Catalog?
              </strong>
              <p style={{ fontSize: '0.88rem', marginBottom: '1rem', opacity: 0.88 }}>
                Message our Pali wholesale desk directly on WhatsApp ({BUSINESS_INFO.phoneDisplay})
                for live video selection.
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hello Punyoday Bangles, please share your wholesale PDF catalog and price list.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={16} />
                Open WhatsApp Now
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="form-card">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
                <CheckCircle2
                  size={52}
                  style={{ color: '#169c46', margin: '0 auto 1rem' }}
                />
                <h3 style={{ fontSize: '1.9rem', marginBottom: '0.6rem' }}>
                  Wholesale Enquiry Ready!
                </h3>
                <p style={{ color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                  Thank you, <strong>{formData.customerName}</strong> ({formData.businessName}).
                  Click below to send your enquiry directly to our Pali wholesale team on WhatsApp
                  for an immediate quote.
                </p>

                <div
                  style={{
                    textAlign: 'left',
                    background: 'var(--cream)',
                    padding: '1.1rem',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '0.88rem',
                    marginBottom: '1.5rem',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {buildSummaryMessage()}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', justifyContent: 'center' }}>
                  <a
                    href={buildWhatsAppUrl(buildSummaryMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp"
                  >
                    <MessageCircle size={18} />
                    Send Enquiry on WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline-maroon"
                    onClick={() => setSubmitted(false)}
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '0.35rem' }}>
                  Wholesale Order Form
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                  All fields marked with * are required for a wholesale quote.
                </p>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="customerName" className="form-label">
                      Customer Name *
                    </label>
                    <input
                      id="customerName"
                      name="customerName"
                      type="text"
                      required
                      className="form-input"
                      placeholder="e.g. Rajesh Sharma"
                      value={formData.customerName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="mobile" className="form-label">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      required
                      className="form-input"
                      placeholder="e.g. +91 98290 XXXXX"
                      value={formData.mobile}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="businessName" className="form-label">
                      Business / Shop Name *
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      required
                      className="form-input"
                      placeholder="e.g. Shree Shringar Bangles"
                      value={formData.businessName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="cityState" className="form-label">
                      City &amp; State *
                    </label>
                    <input
                      id="cityState"
                      name="cityState"
                      type="text"
                      required
                      className="form-input"
                      placeholder="e.g. Jaipur, Rajasthan"
                      value={formData.cityState}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="category" className="form-label">
                      Product Category *
                    </label>
                    <select
                      id="category"
                      name="category"
                      className="form-select"
                      value={formData.category}
                      onChange={handleChange}
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                          {cat.name}
                        </option>
                      ))}
                      <option value="Mixed / All Categories">Mixed / All Categories</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="quantity" className="form-label">
                      Required Quantity (Boxes / Dozens) *
                    </label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="text"
                      required
                      className="form-input"
                      placeholder="e.g. 25 Boxes / 200 Dozens"
                      value={formData.quantity}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group full">
                    <label htmlFor="message" className="form-label">
                      Message / Specific Designs or Sizes
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      className="form-textarea"
                      placeholder="Share preferred colors, sizes (2.2 to 2.10), or delivery timeline..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group full" style={{ marginTop: '0.5rem' }}>
                    <button type="submit" className="btn btn-maroon" style={{ width: '100%' }}>
                      <Send size={17} />
                      Submit Enquiry
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
