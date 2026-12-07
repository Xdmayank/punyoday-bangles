import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, MessageCircle, X, MapPin } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Collections', to: '/collections' },
  { label: 'Wholesale Enquiry', to: '/wholesale' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    'Hello Punyoday Bangles, I would like to enquire about your wholesale bangle catalog.'
  );

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div>
            <span className="topbar-highlight">Direct Manufacturer &amp; Wholesale Supplier</span> — Pan-India Dispatch from Pali, Rajasthan
          </div>
          <div className="topbar-links">
            <span className="topbar-link">
              <MapPin size={14} /> Pali, Rajasthan
            </span>
            <a href={`tel:+${BUSINESS_INFO.phoneRaw}`} className="topbar-link">
              <Phone size={14} /> {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-inner">
          <Link to="/" className="brand-logo" aria-label="Punyoday Bangles Home">
            <div className="brand-emblem">P</div>
            <div className="brand-text-wrap">
              <span className="brand-name">PUNYODAY</span>
              <span className="brand-sub">Bangles • Pali</span>
            </div>
          </Link>

          <nav aria-label="Primary Navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <Link to="/wholesale" className="btn btn-maroon btn-sm">
              Wholesale Quote
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer ${drawerOpen ? 'open' : ''}`}
        onClick={() => setDrawerOpen(false)}
      >
        <div className="mobile-drawer-panel" onClick={(e) => e.stopPropagation()}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="brand-name">PUNYODAY BANGLES</span>
            <button
              type="button"
              className="mobile-menu-btn"
              style={{ display: 'inline-flex' }}
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <ul className="mobile-drawer-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} onClick={() => setDrawerOpen(false)}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <Link
              to="/wholesale"
              className="btn btn-maroon"
              onClick={() => setDrawerOpen(false)}
            >
              Request Wholesale Quote
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} />
              WhatsApp Catalogue
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
