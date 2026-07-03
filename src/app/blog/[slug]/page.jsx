"use client";

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Tag, Phone } from 'lucide-react';
import { blogPosts } from '../page';
import { getWhatsAppURL } from '../../../data/products';
import '../Blog.css';

export default function BlogPost() {
  const { slug } = useParams();
  const router = useRouter();
  const post = blogPosts.find(p => p.slug === slug);
  const related = blogPosts.filter(p => p.slug !== slug).slice(0, 3);

  useEffect(() => {
    if (post) {
      document.title = `${post.title} — Laxmi Metals Blog`;
    }
  }, [post, slug]);

  if (!post) {
    return (
      <div className="not-found">
        <h2>Article not found</h2>
        <Link href="/blog" className="btn btn-primary">← Back to Blog</Link>
      </div>
    );
  }

  return (
    <main className="blog-post-page">
      {/* Hero */}
      <div className="page-hero blog-post-hero">
        <div className="container">
          <button className="back-btn" onClick={() => router.back()} style={{ marginBottom: '20px' }}>
            <ArrowLeft size={16} /> Back to Blog
          </button>
          <div className="post-meta" style={{ marginBottom: '16px' }}>
            <span className="post-category"><Tag size={12} /> {post.category}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
              <Calendar size={13} /> {post.date}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: 'rgba(255,255,255,0.6)' }}>
              <Clock size={13} /> {post.readTime}
            </span>
          </div>
          <h1 className="page-hero-title" style={{ fontSize: 'clamp(24px, 4vw, 40px)', maxWidth: '800px' }}>
            {post.title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="container blog-post-body">
        {/* Main article */}
        <article>
          <img src={post.image} alt={post.title} className="blog-post-img" />
          <p style={{ fontSize: '18px', color: 'var(--text-mid)', lineHeight: '1.75', marginBottom: '32px', fontStyle: 'italic', borderLeft: '4px solid var(--blue-primary)', paddingLeft: '20px' }}>
            {post.excerpt}
          </p>
          <div
            className="article-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* CTA within article */}
          <div style={{
            background: 'linear-gradient(135deg, var(--blue-pale), var(--blue-mid))',
            border: '1px solid var(--blue-primary)',
            borderRadius: 'var(--radius-lg)',
            padding: '28px 32px',
            marginTop: '48px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
          }}>
            <div>
              <h3 style={{ fontSize: '20px', color: 'var(--text-dark)', marginBottom: '6px' }}>
                Need These Products?
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                Contact Laxmi Metals for the best prices and ready stock.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href="tel:+919426470442" className="btn btn-primary">
                <Phone size={15} /> Call Now
              </a>
              <a
                href={getWhatsAppURL(`Hi, I read your article "${post.title}" and would like to enquire about related products.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="post-sidebar">
          <div className="post-sidebar-card">
            <h3>Get a Free Quote</h3>
            <p>Contact our expert team for pricing, specifications and bulk orders.</p>
            <a
              href={getWhatsAppURL("Hi, I need a quote for metal products. Please help me.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: '100%', justifyContent: 'center', marginBottom: '10px' }}
            >
              Chat on WhatsApp
            </a>
            <a href="tel:+919426470442" className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center' }}>
              <Phone size={15} /> +91 94264 70442
            </a>
          </div>

          {/* Related */}
          <div style={{ marginTop: '24px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', marginBottom: '16px', color: 'var(--text-dark)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Related Articles
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {related.map(r => (
                <Link key={r.id} href={`/blog/${r.slug}`} style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border)',
                  background: 'white',
                  transition: 'var(--transition)',
                }}>
                  <img src={r.image} alt={r.title} style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }} />
                  <p style={{ fontSize: '13px', color: 'var(--text-mid)', lineHeight: '1.5', fontWeight: '500' }}>{r.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
