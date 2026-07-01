import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Truck, Award, Users, Phone, CheckCircle2, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, getWhatsAppURL } from '../data/products';
import './Home.css';

export default function Home() {
  useEffect(() => {
    document.title = 'Laxmi Metals — Premium Copper, Brass & Metal Supplier in India';
  }, []);

  const featuredProducts = products.slice(0, 6);

  const stats = [
    { number: '55+', label: 'Years Experience' },
    { number: '500+', label: 'Products in Stock' },
    { number: '10000+', label: 'Happy Clients' },
    { number: '10+', label: 'Metal Categories' },
  ];

  const whyUs = [
    { icon: <Shield size={28} />, title: 'Quality Assured', desc: 'All products meet IS/BS/DIN standards with proper mill certifications.' },
    { icon: <Truck size={28} />, title: 'Ready Stock', desc: 'Large inventory for immediate dispatch across India.' },
    { icon: <Award size={28} />, title: 'Trusted Brand', desc: 'Over four decades of trust in the metal trading industry.' },
    { icon: <Users size={28} />, title: 'Expert Support', desc: 'Technical guidance for product selection and specification matching.' },
  ];

  const testimonials = [
    { name: 'Rajesh Shah', company: 'Shah Engineering', text: 'Laxmi Metals has been our go-to supplier for brass rods and pipes for over 10 years. Consistent quality and great service.', rating: 5 },
    { name: 'Priya Patel', company: 'Patel Manufacturing', text: 'Their copper wire quality is exceptional. Always in stock and delivery is prompt. Highly recommended!', rating: 5 },
    { name: 'Amit Mehta', company: 'Mehta Industries', text: 'Great pricing on bulk orders. The Brass Aggarwal sheets are of excellent quality and their team is very responsive on WhatsApp.', rating: 5 },
  ];

  return (
    <main className="home-page">
      {/* ======================== HERO ======================== */}
      <section className="hero" id="home">
        <div className="hero-bg">
          <img src="/images/hero_banner.png" alt="Laxmi Metals Premium Metal Products" className="hero-bg-img" />
          <div className="hero-bg-overlay" />
        </div>
        <div className="container hero-content">
          <div className="hero-text animate-fadeUp">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Trusted Metal Stockist Since 2000+
            </div>
            <h1 className="hero-title">
              Premium Quality<br />
              <span className="hero-title-accent">Copper & Brass</span><br />
              Metal Supply
            </h1>
            <p className="hero-subtitle">
              Stockist &amp; Trader of Copper, Brass, Nickel Silver, Stainless Steel and
              Aluminium in Sheets, Rods, Bars, Pipes, Flats and more. Ready stock.
              Best prices. Pan-India delivery.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary hero-cta">
                View Our Products <ArrowRight size={18} />
              </Link>
              <a
                href={getWhatsAppURL("Hi, I'd like to inquire about your metal products and pricing.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp hero-cta"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Enquiry
              </a>
            </div>
            <div className="hero-checks">
              {['Ready Stock', 'Mill Certified', 'Bulk Orders Welcome', 'Pan-India Delivery'].map(t => (
                <span key={t} className="hero-check"><CheckCircle2 size={14} /> {t}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll">
          <div className="scroll-dot" />
        </div>
      </section>

      {/* ======================== STATS ======================== */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-card">
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== FEATURED PRODUCTS ======================== */}
      <section className="section" id="featured-products">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">Our Catalog</p>
              <h2 className="section-title">Featured <span>Products</span></h2>
              <div className="divider" />
              <p className="section-subtitle">
                Browse our extensive range of premium copper and brass products.
                All available in ready stock for immediate dispatch.
              </p>
            </div>
            <Link to="/products" className="btn btn-outline view-all-btn">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="products-grid">
            {featuredProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/products" className="btn btn-primary">
              View All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ======================== WHY CHOOSE US ======================== */}
      <section className="why-section section">
        <div className="why-bg" />
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p className="section-label">Our Advantages</p>
            <h2 className="section-title">Why Choose <span>Laxmi Metals?</span></h2>
            <div className="divider" style={{ margin: '16px auto 0' }} />
          </div>
          <div className="why-grid">
            {whyUs.map((item, i) => (
              <div key={i} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h3 className="why-title">{item.title}</h3>
                <p className="why-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== CATEGORIES BANNER ======================== */}
      <section className="categories-section section-sm">
        <div className="container">
          <div className="cat-grid">
            {[
              { name: 'Copper Products', items: '3 Products', img: '/images/copper_wire.png', filter: 'Copper' },
              { name: 'Brass Products', items: '7 Products', img: '/images/brass_sheet.png', filter: 'Brass' },
            ].map(cat => (
              <Link key={cat.name} to={`/products?cat=${cat.filter}`} className="cat-card">
                <img src={cat.img} alt={cat.name} className="cat-img" />
                <div className="cat-overlay" />
                <div className="cat-info">
                  <h3 className="cat-name">{cat.name}</h3>
                  <span className="cat-items">{cat.items} — Shop Now →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== TESTIMONIALS ======================== */}
      <section className="section testimonials-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p className="section-label">Client Reviews</p>
            <h2 className="section-title">What Our <span>Clients Say</span></h2>
            <div className="divider" style={{ margin: '16px auto 0' }} />
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card card">
                <div className="testi-stars">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={15} fill="#F5C843" color="#F5C843" />
                  ))}
                </div>
                <p className="testi-text">"{t.text}"</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.name[0]}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-company">{t.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== CTA STRIP ======================== */}
      <section className="cta-strip">
        <div className="container cta-inner">
          <div className="cta-text">
            <h2>Ready to Order? Let's Talk!</h2>
            <p>Contact us via WhatsApp for instant quotes and bulk pricing.</p>
          </div>
          <div className="cta-actions">
            <a href="tel:+919426470442" className="btn btn-ghost">
              <Phone size={16} /> Call Now
            </a>
            <a
              href={getWhatsAppURL("Hi, I want to place a bulk order. Please share your best prices.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Get Quote on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
