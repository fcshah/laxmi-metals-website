import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight, ExternalLink } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About Us' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
  ];

  const products = [
    { to: '/products?cat=Copper', label: 'Copper Wire' },
    { to: '/products?cat=Copper', label: 'Copper Fittings' },
    { to: '/products?cat=Copper', label: 'Copper Brazing Rods' },
    { to: '/products?cat=Brass', label: 'Brass Pipes' },
    { to: '/products?cat=Brass', label: 'Brass Rods' },
    { to: '/products?cat=Brass', label: 'Brass Sheets' },
  ];

  return (
    <footer className="footer">
      <div className="footer-wave" />
      <div className="footer-body">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/logo.svg" alt="Laxmi Metals Logo" style={{ height: '56px', width: 'auto' }} />
            </Link>
            <p className="footer-desc">
              We are stockist and trader of Copper, Brass, Nickel Silver and Stainless Steel in the form of Sheets, Rods, Bars, Pipes, Flats and more.
            </p>
            <div className="footer-social">
              <a
                href="https://wa.me/919426470442"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn wa-btn"
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
              <a href="mailto:sales@laxmimetals.co" className="social-btn email-btn" aria-label="Email">
                <Mail size={16} /> Email Us
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h3 className="footer-col-title">Quick Links</h3>
            <ul className="footer-links">
              {quickLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="footer-link">
                    <ArrowRight size={13} /> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="footer-col">
            <h3 className="footer-col-title">Our Products</h3>
            <ul className="footer-links">
              {products.map(p => (
                <li key={p.label}>
                  <Link to={p.to} className="footer-link">
                    <ArrowRight size={13} /> {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h3 className="footer-col-title">Contact Us</h3>
            <ul className="footer-contact-list">
              <li>
                <Phone size={15} />
                <a href="tel:+919426470442">+91 94264 70442</a>
              </li>
              <li>
                <Mail size={15} />
                <a href="mailto:sales@laxmimetals.co">sales@laxmimetals.co</a>
              </li>
              <li style={{ alignItems: 'flex-start' }}>
                <MapPin size={15} style={{ marginTop: '5px', flexShrink: 0 }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', lineHeight: '1.4' }}>
                  <span><strong>Main Shop:</strong><br/>1562, Patel Vas, Bardolpura,<br/>O/S. Dariyapur Gate, Ahmedabad 380004</span>
                  <span><strong>Branch:</strong><br/>G-A/22, Aust Vinayak Complex, Nr. Ramji Mandir,<br/>Bardolpura, O/S. Dariyapur Gate, Ahmedabad 380004</span>
                </div>
              </li>
            </ul>
            <a
              href="https://wa.me/c/919426470442"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-catalog-btn"
            >
              <ExternalLink size={14} /> View WhatsApp Catalog
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} Laxmi Metals. All rights reserved.</p>
          <p>
            Designed with ❤️ by <Link to="https://hexafive.org">Hexafive</Link> |{' '}
            <a href="mailto:sales@laxmimetals.co">support@hexafive.org</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
