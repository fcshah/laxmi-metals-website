import { useEffect } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, Award, Users, Package, Shield } from 'lucide-react';
import { getWhatsAppURL } from '../data/products';
import './About.css';

export default function About() {
  useEffect(() => {
    document.title = 'About Us — Laxmi Metals | Metal Supplier & Stockist';
    window.scrollTo(0, 0);
  }, []);

  const milestones = [
    { year: '1970', event: 'Laxmi Metals founded as a small copper and brass trading firm.' },
    { year: '1998', event: 'Expanded product range to include Nickel Silver and Stainless Steel.' },
    { year: '2010', event: 'Established as one of the leading stockists in the region.' },
    { year: '2015', event: 'Started stocking Imported Aggarwal Brass Sheets — industry benchmark.' },
    { year: '2020', event: 'Launched WhatsApp Business catalog for seamless customer ordering.' },
    { year: '2026', event: 'Serving 10000+ clients pan-India with several products in ready stock.' },
  ];

  const values = [
    { icon: <Shield size={24} />, title: 'Integrity', desc: 'We maintain honest pricing, genuine quality and transparent business practices.' },
    { icon: <Award size={24} />, title: 'Quality First', desc: 'Every product is sourced from certified mills and meets international standards.' },
    { icon: <Users size={24} />, title: 'Customer Focus', desc: 'Our team is always available for technical guidance and after-sales support.' },
    { icon: <Package size={24} />, title: 'Ready Stock', desc: 'Large inventory ensures immediate availability for urgent requirements.' },
  ];

  const certifications = [
    'IS 407 Certified Products',
    'BS 2871 Standard Stock',
    'DIN 17660 Compliance',
    'Mill Test Certificates Available',
    'GST Registered Business',
    'MSME Registered',
  ];

  return (
    <main className="about-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="section-label">Our Story</p>
          <h1 className="page-hero-title">About <span>Laxmi Metals</span></h1>
          <p className="page-hero-sub">
            Four decades of excellence in copper and brass metal trading.
            Built on trust, quality and customer satisfaction.
          </p>
        </div>
      </div>

      {/* ---- Who We Are ---- */}
      <section className="section">
        <div className="container about-grid">
          <div className="about-image-side">
            <div className="about-img-stack">
              <img src="/images/brass_pipes.png" alt="Brass Pipes" className="about-img-main" />
              <img src="/images/copper_wire.png" alt="Copper Wire" className="about-img-small" />
              <div className="about-exp-badge">
                <div className="exp-number">55+</div>
                <div className="exp-text">Years of<br />Excellence</div>
              </div>
            </div>
          </div>
          <div className="about-text-side">
            <p className="section-label">Who We Are</p>
            <h2 className="section-title">Ahmedabad's Trusted<br /><span>Metal Stockist</span></h2>
            <div className="divider" />
            <p className="about-desc">
              Laxmi Metals is a leading stockist and trader of non-ferrous metals, established with
              the mission to supply premium quality metals at competitive prices. Based in Ahmedabad,
              we serve industries, fabricators, engineers and manufacturers across India.
            </p>
            <p className="about-desc">
              We specialize in <strong>Copper, Brass, Nickel Silver, Stainless Steel and Aluminium</strong>
              in various forms — Sheets, Rods, Bars, Pipes, Flats, Wires and more. Our extensive
              inventory ensures immediate dispatch for both small and bulk orders.
            </p>
            <ul className="about-highlights">
              {[
                'Stockist of Imported Aggarwal Brass Sheets',
                'Premium Brass Pipes, Rods & Profiles',
                'Ready stock for instant delivery',
                'Technical guidance & mill certificates',
                'WhatsApp ordering for convenience',
              ].map((h, i) => (
                <li key={i}><CheckCircle2 size={16} /> {h}</li>
              ))}
            </ul>
            <div className="about-contact">
              <a href="tel:+919426470442" className="btn btn-primary">
                <Phone size={16} /> +91 94264 70442
              </a>
              <a
                href={getWhatsAppURL("Hi, I want to know more about Laxmi Metals and your products.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Our Values ---- */}
      <section className="section values-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p className="section-label">What Drives Us</p>
            <h2 className="section-title">Our Core <span>Values</span></h2>
            <div className="divider" style={{ margin: '16px auto 0' }} />
          </div>
          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Timeline ---- */}
      <section className="section-sm timeline-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <p className="section-label">Our Journey</p>
            <h2 className="section-title">Company <span>Milestones</span></h2>
            <div className="divider" style={{ margin: '16px auto 0' }} />
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={i} className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-dot" />
                <div className="timeline-card">
                  <div className="timeline-year">{m.year}</div>
                  <p className="timeline-event">{m.event}</p>
                </div>
              </div>
            ))}
            <div className="timeline-line" />
          </div>
        </div>
      </section>

      {/* ---- Certifications ---- */}
      <section className="cert-section section-sm">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <p className="section-label">Standards We Maintain</p>
            <h2 className="section-title">Quality <span>Certifications</span></h2>
            <div className="divider" style={{ margin: '16px auto 0' }} />
          </div>
          <div className="cert-grid">
            {certifications.map((c, i) => (
              <div key={i} className="cert-item">
                <CheckCircle2 size={20} />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Business Info ---- */}
      <section className="section-sm biz-section">
        <div className="container">
          <div className="biz-card">
            <div className="biz-info">
              <h2 className="biz-title">Laxmi Metals</h2>
              <p className="biz-type">Metal Supplier · Commercial & Industrial · Metal Fabricator</p>
              <div className="biz-details">
                <div className="biz-detail">
                  <Phone size={16} />
                  <a href="tel:+919426470442">+91 94264 70442</a>
                </div>
                <div className="biz-detail">
                  <Mail size={16} />
                  <a href="mailto:sales@laxmimetals.co">sales@laxmimetals.co</a>
                </div>
                <div className="biz-detail">
                  <MapPin size={16} />
                  <span>Gujarat, India</span>
                </div>
              </div>
            </div>
            <div className="biz-hours">
              <h3>Business Hours</h3>
              <div className="hours-row"><span>Monday – Saturday</span><span>9:00 AM – 8:00 PM</span></div>
              <div className="hours-row"><span>Sunday</span><span>10:00 AM – 5:00 PM</span></div>
              <div className="hours-status">🟢 Currently Open</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
