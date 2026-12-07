import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/products';

export default function Footer() {
  const waUrl = buildWhatsAppUrl(
    'Hello Punyoday Bangles, I am interested in wholesale bangle orders.'
  );

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-logo" style={{ marginBottom: '1rem' }}>
              <div className="brand-emblem">P</div>
              <div className="brand-text-wrap">
                <span className="brand-name" style={{ color: '#FFFFFF' }}>
                  PUNYODAY BANGLES
                </span>
                <span className="brand-sub" style={{ color: '#E2BE72' }}>
                  Pali, Rajasthan • India
                </span>
              </div>
            </div>
            <p style={{ fontSize: '0.9rem', marginBottom: '1.25rem', maxWidth: '340px' }}>
              Trusted manufacturer and wholesale supplier of Plastic Bangles, Lakh Bangles,
              Kashmiri, Designer &amp; Traditional Rajasthani Bangles serving retailers and
              distributors across India.
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold btn-sm"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Punyoday</Link>
              </li>
              <li>
                <Link to="/collections">Our Collections</Link>
              </li>
              <li>
                <Link to="/wholesale">Wholesale Enquiry</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Categories</h4>
            <ul className="footer-links">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link to={`/collections?category=${cat.id}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Factory &amp; Wholesale Desk</h4>
            <ul className="footer-links" style={{ gap: '0.85rem' }}>
              <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <MapPin size={17} style={{ color: '#E2BE72', flexShrink: 0, marginTop: '3px' }} />
                <span>{BUSINESS_INFO.location}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Phone size={16} style={{ color: '#E2BE72', flexShrink: 0 }} />
                <a href={`tel:+${BUSINESS_INFO.phoneRaw}`}>{BUSINESS_INFO.phoneDisplay}</a>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Mail size={16} style={{ color: '#E2BE72', flexShrink: 0 }} />
                <a href={`mailto:${BUSINESS_INFO.email}`}>{BUSINESS_INFO.email}</a>
              </li>
              <li style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Clock size={16} style={{ color: '#E2BE72', flexShrink: 0 }} />
                <span>{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All Rights Reserved.
          </span>
          <span>GSTIN: {BUSINESS_INFO.gstin} • Wholesale &amp; Bulk Supply Only</span>
        </div>
      </div>
    </footer>
  );
}
