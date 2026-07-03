"use client";

import { Suspense, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Filter, Search } from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { products, categories, getWhatsAppURL } from '../../data/products';
import './Products.css';

function ProductsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [search, setSearch] = useState('');

  const catParam = searchParams.get('cat') || 'All';

  const filtered = products.filter(p => {
    const matchCat = catParam === 'All' || p.category === catParam;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="products-page">
      {/* Page header */}
      <div className="page-hero">
        <div className="container">
          <p className="section-label">Metal Catalog</p>
          <h1 className="page-hero-title">Our <span>Products</span></h1>
          <p className="page-hero-sub">
            Browse our extensive range of premium copper and brass metal products.
            All items available in ready stock. Contact us for bulk pricing.
          </p>
        </div>
      </div>

      <div className="container products-layout">
        {/* Filters */}
        <aside className="products-sidebar">
          <div className="sidebar-section">
            <h3 className="sidebar-title"><Filter size={15} /> Filter by Category</h3>
            <ul className="cat-filter-list">
              {categories.map(cat => (
                <li key={cat}>
                  <button
                    className={`cat-filter-btn ${catParam === cat ? 'cat-filter-active' : ''}`}
                    onClick={() => router.push(cat === 'All' ? '/products' : `/products?cat=${cat}`)}
                  >
                    {cat}
                    <span className="cat-count">
                      {cat === 'All' ? products.length : products.filter(p => p.category === cat).length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact sidebar */}
          <div className="sidebar-contact">
            <div className="sidebar-contact-icon">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </div>
            <h4>Need Help?</h4>
            <p>Chat with our expert for product selection & pricing</p>
            <a
              href={getWhatsAppURL("Hi, I need help selecting the right metal product for my requirements.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
            >
              Chat on WhatsApp
            </a>
          </div>
        </aside>

        {/* Main content */}
        <div className="products-main">
          {/* Search */}
          <div className="products-search-bar">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="search-input"
            />
            <span className="results-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''}</span>
          </div>

          {filtered.length === 0 ? (
            <div className="no-results">
              <p>No products found. Try a different search or category.</p>
              <button className="btn btn-outline" onClick={() => { setSearch(''); router.push('/products'); }}>
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="products-grid-full">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

// ── Products Listing Page ────────────────────────────────────────────
export default function Products() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
