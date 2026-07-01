import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from 'lucide-react';
import { getWhatsAppURL } from '../data/products';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', product: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us — Laxmi Metals | Get a Quote Today';
    window.scrollTo(0, 0);
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    // Build WhatsApp message from form
    const msg = `Hi Laxmi Metals!%0AName: ${form.name}%0APhone: ${form.phone}%0AEmail: ${form.email}%0AProduct Interest: ${form.product}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/919426470442?text=${msg}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactInfo = [
    {
      icon: <Phone size={22} />,
      title: 'Call Us',
      primary: '+91 94264 70442',
      secondary: 'Mon – Sat, 9AM – 8PM',
      href: 'tel:+919426470442',
    },
    {
      icon: <Mail size={22} />,
      title: 'Email Us',
      primary: 'sales@laxmimetals.co',
      secondary: 'We reply within 2 hours',
      href: 'mailto:sales@laxmimetals.co',
    },
    {
      icon: <MessageCircle size={22} />,
      title: 'WhatsApp',
      primary: '+91 94264 70442',
      secondary: 'Chat for instant quotes',
      href: 'https://wa.me/919426470442',
    },
    {
      icon: <MapPin size={22} />,
      title: 'Our Offices',
      primary: (
        <span style={{ fontSize: '0.9em', display: 'block', lineHeight: '1.4' }}>
          <strong>Main Shop:</strong><br />
          1562, Patel Vas, Bardolpura,<br />
          O/S. Dariyapur Gate, Ahmedabad 380004<br /><br />
          <strong>Branch:</strong><br />
          G-A/22, Aust Vinayak Complex, Nr. Ramji Mandir,<br />
          Bardolpura, O/S. Dariyapur Gate, Ahmedabad 380004
        </span>
      ),
      secondary: 'Pan-India delivery available',
      href: null,
    },
  ];

  return (
    <main className="contact-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="section-label">Get In Touch</p>
          <h1 className="page-hero-title">Contact <span>Us</span></h1>
          <p className="page-hero-sub">
            Ready to order or need a quote? We're here to help. Reach us via
            phone, email or WhatsApp for instant response.
          </p>
        </div>
      </div>

      {/* Contact info cards */}
      <section className="section-sm contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((info, i) => (
              <div key={i} className="contact-info-card">
                <div className="contact-icon">{info.icon}</div>
                <h3>{info.title}</h3>
                {info.href ? (
                  <a href={info.href} className="contact-primary" target={info.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                    {info.primary}
                  </a>
                ) : (
                  <span className="contact-primary">{info.primary}</span>
                )}
                <p className="contact-secondary">{info.secondary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + WhatsApp */}
      <section className="section contact-main-section">
        <div className="container contact-main-grid">
          {/* Form */}
          <div className="contact-form-wrap">
            <div className="form-header">
              <h2>Send Us a Message</h2>
              <p>Fill the form below and we'll respond within 2 hours during business hours.</p>
            </div>

            {submitted && (
              <div className="form-success">
                ✅ Opening WhatsApp with your enquiry details! We'll respond shortly.
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form" id="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label htmlFor="product">Product Interest</label>
                <select id="product" name="product" value={form.product} onChange={handleChange}>
                  <option value="">Select a product category</option>
                  <option value="Copper Wire">Copper Wire</option>
                  <option value="Copper Fittings">Copper Fittings</option>
                  <option value="Copper Brazing Rods">Copper Brazing Rods</option>
                  <option value="Brass Brazing Rod">Brass Brazing Rod</option>
                  <option value="Brass Aggarwal Sheet">Brass Aggarwal Sheet</option>
                  <option value="Brass Wire">Brass Wire</option>
                  <option value="Brass Flats">Brass Flats</option>
                  <option value="Brass Pipes">Brass Pipes</option>
                  <option value="Brass Rods">Brass Rods</option>
                  <option value="Brass Sheet">Brass Sheet</option>
                  <option value="Other">Other / Multiple Products</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Please describe your requirements — quantity, specifications, timeline..."
                  rows={5}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary submit-btn" id="submit-enquiry-btn">
                <Send size={16} /> Send via WhatsApp
              </button>
              <p className="form-note">
                Clicking "Send" will open WhatsApp with your enquiry pre-filled. We respond fastest on WhatsApp!
              </p>
            </form>
          </div>

          {/* Right side */}
          <div className="contact-right">
            {/* WhatsApp CTA */}
            <div className="wa-cta-card">
              <div className="wa-cta-icon">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <h3>Prefer WhatsApp?</h3>
              <p>Get instant responses! Our team is active on WhatsApp during business hours.</p>
              <a
                href={getWhatsAppURL("Hi Laxmi Metals! I would like to enquire about your metal products.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Chat on WhatsApp Now
              </a>
              <a
                href="https://wa.me/c/919426470442"
                target="_blank"
                rel="noopener noreferrer"
                className="catalog-link"
              >
                📦 View our WhatsApp Product Catalog →
              </a>
            </div>

            {/* Business hours */}
            <div className="hours-card">
              <h3><Clock size={16} /> Business Hours</h3>
              <div className="hours-list">
                <div className="hours-row">
                  <span>Monday – Friday</span>
                  <span>9:00 AM – 8:00 PM</span>
                </div>
                <div className="hours-row">
                  <span>Saturday</span>
                  <span>9:00 AM – 6:00 PM</span>
                </div>
                <div className="hours-row">
                  <span>Sunday</span>
                  <span>10:00 AM – 4:00 PM</span>
                </div>
              </div>
              <div className="hours-status">🟢 Currently Open — We're ready to help!</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
