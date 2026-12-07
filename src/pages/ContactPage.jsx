import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Send, CheckCircle2 } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <SEOHead
        title="Contact Us — Pali, Rajasthan"
        description="Contact Punyoday Bangles in Pali, Rajasthan for wholesale plastic bangles, lakh bangles, and pan-India distribution."
      />

      <section className="page-banner">
        <div className="container">
          <h1>Contact Punyoday Bangles</h1>
          <p>
            Connect with our Pali, Rajasthan manufacturing &amp; wholesale dispatch desk for bulk
            orders, showroom visits, and dealership inquiries.
          </p>
        </div>
      </section>

      <section className="section-pad section-cream">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          {/* Contact Details */}
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div>
              <div className="section-eyebrow" style={{ justifyContent: 'flex-start' }}>
                Factory &amp; Showroom
              </div>
              <h2 className="section-title" style={{ marginBottom: '0.75rem' }}>
                Reach Us in Pali, Rajasthan
              </h2>
              <p style={{ color: 'var(--ink-muted)' }}>
                Whether you are an established bangle distributor or launching a retail jewellery
                counter, our team is ready to assist you with samples and wholesale pricing.
              </p>
            </div>

            <div className="form-card" style={{ padding: '1.6rem', display: 'grid', gap: '1.2rem' }}>
              <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                <MapPin size={22} style={{ color: 'var(--maroon)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ display: 'block', color: 'var(--maroon-deep)' }}>
                    Manufacturing &amp; Wholesale Office
                  </strong>
                  <span style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
                    {BUSINESS_INFO.location}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                <Phone size={20} style={{ color: 'var(--maroon)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ display: 'block', color: 'var(--maroon-deep)' }}>
                    Wholesale Helpline
                  </strong>
                  <a
                    href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                    style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                <Mail size={20} style={{ color: 'var(--maroon)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ display: 'block', color: 'var(--maroon-deep)' }}>Email</strong>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                <Clock size={20} style={{ color: 'var(--maroon)', flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong style={{ display: 'block', color: 'var(--maroon-deep)' }}>
                    Business Hours
                  </strong>
                  <span style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
                    {BUSINESS_INFO.hours}
                  </span>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  'Hello Punyoday Bangles, I would like to connect with your Pali office.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={18} />
                Chat Directly on WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Contact Form */}
          <div className="form-card">
            {sent ? (
              <div style={{ textAlign: 'center', padding: '2rem 0.5rem' }}>
                <CheckCircle2 size={48} style={{ color: '#169c46', margin: '0 auto 0.85rem' }} />
                <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>Message Received</h3>
                <p style={{ color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                  Thank you, <strong>{name}</strong>. Our Pali team will call you back shortly, or
                  you can connect instantly on WhatsApp below.
                </p>
                <a
                  href={buildWhatsAppUrl(`Hello Punyoday Bangles, I am ${name} (${phone}). ${msg}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={18} />
                  Continue on WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '0.4rem' }}>Send a Quick Message</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginBottom: '1.5rem' }}>
                  Have a question about transport, GST billing, or custom samples? Write to us.
                </p>

                <div style={{ display: 'grid', gap: '1.1rem' }}>
                  <div className="form-group">
                    <label htmlFor="contactName" className="form-label">
                      Your Name *
                    </label>
                    <input
                      id="contactName"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactPhone" className="form-label">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contactPhone"
                      type="tel"
                      required
                      className="form-input"
                      placeholder="+91 98XXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactMsg" className="form-label">
                      Message *
                    </label>
                    <textarea
                      id="contactMsg"
                      rows={4}
                      required
                      className="form-textarea"
                      placeholder="How can our wholesale team help you?"
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-maroon">
                    <Send size={17} />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
