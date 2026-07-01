import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Tag } from 'lucide-react';
import './Blog.css';

const blogPosts = [
  {
    id: 1,
    slug: 'difference-between-copper-and-brass',
    title: 'Copper vs Brass: What\'s the Difference and When to Use Which?',
    excerpt: 'Copper and brass are both widely used in industry, but they have distinctly different properties. Learn when to choose copper wire, copper pipes or brass products for your application.',
    category: 'Metal Guide',
    date: 'June 15, 2026',
    readTime: '5 min read',
    image: '/images/copper_wire.png',
    content: `
      <h2>Understanding Copper and Brass</h2>
      <p>Copper (Cu) is a pure metal, while Brass is an alloy of Copper and Zinc (typically 60-70% Cu, 30-40% Zn). Both have unique properties that make them suitable for different applications.</p>
      
      <h3>Key Properties of Copper</h3>
      <ul>
        <li><strong>Electrical Conductivity:</strong> Copper is the second best electrical conductor after silver, making it ideal for wiring, transformers and motors.</li>
        <li><strong>Thermal Conductivity:</strong> Excellent heat transfer properties used in heat exchangers and HVAC systems.</li>
        <li><strong>Corrosion Resistance:</strong> Naturally forms a protective oxide layer (patina).</li>
        <li><strong>Malleability:</strong> Easily drawn into wires and formed into tubes.</li>
      </ul>

      <h3>Key Properties of Brass</h3>
      <ul>
        <li><strong>Machinability:</strong> Free-machining brass is one of the most machinable metals available.</li>
        <li><strong>Aesthetic Appeal:</strong> Gold-like appearance makes it popular for decorative applications.</li>
        <li><strong>Acoustic Properties:</strong> Used in musical instruments for its resonance.</li>
        <li><strong>Corrosion Resistance:</strong> Better than pure copper in certain environments.</li>
      </ul>

      <h3>When to Use Copper</h3>
      <p>Choose copper when you need maximum electrical conductivity, superior thermal properties or when working with food/potable water systems where antimicrobial properties are important.</p>

      <h3>When to Use Brass</h3>
      <p>Choose brass for precision machined parts, decorative fittings, valves, locks, and applications where a combination of corrosion resistance and machinability is required.</p>

      <h2>Conclusion</h2>
      <p>Both materials have their place in industry. At Laxmi Metals, we stock extensive ranges of both copper and brass products. Contact us for guidance on selecting the right material for your specific application.</p>
    `,
  },
  {
    id: 2,
    slug: 'types-of-brass-sheets-guide',
    title: 'Complete Guide to Brass Sheets: Types, Grades and Applications',
    excerpt: 'From Cartridge Brass to Naval Brass — understanding the different grades of brass sheets helps you choose the right material. This guide covers everything you need to know about brass sheets.',
    category: 'Product Guide',
    date: 'June 8, 2026',
    readTime: '7 min read',
    image: '/images/brass_sheet.png',
    content: `
      <h2>Types of Brass Sheets</h2>
      <p>Brass sheets are available in several grades, each optimized for specific applications. Here are the most common types we stock at Laxmi Metals:</p>

      <h3>1. Cartridge Brass (70/30) — CW505L</h3>
      <p>Contains 70% copper and 30% zinc. This is the most ductile of the common brasses, making it ideal for deep drawing, cold forming and stamping operations.</p>
      <ul>
        <li>Best for: Deep drawn components, cartridge cases, radiator cores</li>
        <li>Thickness range: 0.3mm – 3mm</li>
      </ul>

      <h3>2. Standard Brass (63/37) — CW508L</h3>
      <p>The workhorse grade containing 63% copper and 37% zinc. Offers an excellent balance of strength, formability and machinability.</p>
      <ul>
        <li>Best for: General engineering, stampings, electrical components</li>
        <li>Thickness range: 0.5mm – 6mm</li>
      </ul>

      <h3>3. Aggarwal Imported Brass Sheets</h3>
      <p>Laxmi Metals is a stockist of the renowned Aggarwal brand of imported brass sheets. These are known for their superior surface finish, consistent thickness tolerance and premium quality.</p>
      <ul>
        <li>Used by: Precision manufacturers, decorative application makers</li>
        <li>Quality: Best-in-class surface finish</li>
      </ul>

      <h2>Choosing the Right Brass Sheet</h2>
      <p>Consider the following factors: required formability, machinability needs, surface finish requirements, corrosion environment and cost considerations.</p>

      <p>Contact Laxmi Metals at +91 94264 70442 or on WhatsApp for expert guidance and competitive pricing.</p>
    `,
  },
  {
    id: 3,
    slug: 'copper-wire-buying-guide-india',
    title: 'Copper Wire Buying Guide: Gauges, Standards and Market Pricing in India',
    excerpt: 'Everything you need to know before buying copper wire in India — from understanding AWG and SWG gauge systems to current market price trends and what to check for quality.',
    category: 'Buying Guide',
    date: 'May 28, 2026',
    readTime: '6 min read',
    image: '/images/copper_brazing_rods.png',
    content: `
      <h2>Understanding Copper Wire Gauges</h2>
      <p>Copper wire is measured in gauges. In India, two systems are commonly used:</p>

      <h3>SWG (Standard Wire Gauge)</h3>
      <p>The most common system in India. A higher SWG number means a thinner wire:</p>
      <ul>
        <li>SWG 14 = 2.032mm diameter — used for power distribution</li>
        <li>SWG 20 = 0.914mm diameter — used for general wiring</li>
        <li>SWG 30 = 0.305mm diameter — used for winding and electronics</li>
      </ul>

      <h3>AWG (American Wire Gauge)</h3>
      <p>Increasingly used for international projects. AWG numbers also increase as wire gets thinner.</p>

      <h2>Types of Copper Wire</h2>
      <ul>
        <li><strong>Bare Copper Wire:</strong> Uncoated, used for grounding and earthing</li>
        <li><strong>Tinned Copper Wire:</strong> Tin-coated for improved solderability and corrosion resistance</li>
        <li><strong>Enameled Copper Wire:</strong> Insulated with enamel for transformer and motor winding</li>
      </ul>

      <h2>Quality Checks When Buying</h2>
      <ul>
        <li>Verify electrical resistivity (should be ≤1.724 µΩ·cm for pure copper)</li>
        <li>Check conductivity percentage (min 99.9% IACS for ETP copper)</li>
        <li>Request mill test certificate (MTC) from the supplier</li>
        <li>Verify weight per km against standard tables</li>
      </ul>

      <h2>Market Pricing in India</h2>
      <p>Copper prices in India are closely linked to LME (London Metal Exchange) prices plus import duties and local margins. Prices can vary significantly. Always get at least 3 quotes and verify the copper purity.</p>

      <p>At Laxmi Metals, we offer competitive pricing with transparent billing. Contact us on WhatsApp at +91 94264 70442 for the latest rates.</p>
    `,
  },
  {
    id: 4,
    slug: 'brass-pipes-vs-copper-pipes',
    title: 'Brass Pipes vs Copper Pipes: Which Is Better for Plumbing?',
    excerpt: 'When selecting pipes for plumbing and HVAC, the choice between brass and copper can significantly impact performance and cost. Here is a detailed comparison to help you decide.',
    category: 'Technical Guide',
    date: 'May 18, 2026',
    readTime: '4 min read',
    image: '/images/brass_pipes.png',
    content: `
      <h2>Brass vs Copper Pipes: A Technical Comparison</h2>
      <p>Both brass and copper pipes are excellent choices for plumbing, but they have different characteristics suited to different applications.</p>

      <h3>Cost</h3>
      <p>Brass pipes are generally less expensive than copper pipes for equivalent pressure ratings, making them popular for budget-conscious projects.</p>

      <h3>Corrosion Resistance</h3>
      <p>Copper excels in soft water environments and offers natural antimicrobial properties. Brass performs better in hard water conditions and saline environments.</p>

      <h3>Pressure Rating</h3>
      <p>Brass pipes typically offer higher pressure ratings than copper of the same wall thickness, making them suitable for high-pressure applications.</p>

      <h3>Applications</h3>
      <ul>
        <li><strong>Use Copper:</strong> Potable water systems, HVAC refrigerant lines, medical gas systems</li>
        <li><strong>Use Brass:</strong> Industrial plumbing, hydraulic systems, high-pressure applications, decorative plumbing</li>
      </ul>

      <p>Laxmi Metals stocks both Premium Brass Pipes & Copper Fittings. Contact us for availability and pricing: +91 94264 70442</p>
    `,
  },
  {
    id: 5,
    slug: 'metal-brazing-guide-rods',
    title: 'Complete Guide to Brazing: Copper vs Brass Brazing Rods',
    excerpt: 'Brazing is a metal joining process that operates between 450°C and 900°C. Choosing the right brazing rod is critical for joint strength and quality. This guide explains when to use copper vs brass brazing rods.',
    category: 'Technical Guide',
    date: 'May 5, 2026',
    readTime: '5 min read',
    image: '/images/copper_brazing_rods.png',
    content: `
      <h2>What is Brazing?</h2>
      <p>Brazing is a metal joining process in which a filler metal (brazing rod) is melted and drawn into the gap between two base metals. The brazing rod melts but the base metals do not.</p>

      <h3>Copper Brazing Rods</h3>
      <p>Used for joining copper-to-copper connections, particularly in refrigeration and HVAC systems. They offer excellent joint strength and conductivity.</p>
      <ul>
        <li>Melting range: 875°C – 895°C</li>
        <li>Best for: Copper tube joints, refrigeration</li>
      </ul>

      <h3>Brass Brazing Rods</h3>
      <p>Versatile rods used for joining steel, cast iron and copper. Ideal when you need to join dissimilar metals.</p>
      <ul>
        <li>Melting range: 870°C – 920°C</li>
        <li>Best for: Steel fabrication, cast iron repair</li>
      </ul>

      <p>Laxmi Metals stocks both Copper and Brass Brazing Rods. Contact us: +91 94264 70442</p>
    `,
  },
  {
    id: 6,
    slug: 'nickel-silver-vs-brass',
    title: 'Nickel Silver vs Brass: Uses in Industry and Why the Difference Matters',
    excerpt: 'Despite its name, nickel silver contains no actual silver. Learn about the key differences between nickel silver and brass, and why each material is preferred for specific industrial applications.',
    category: 'Metal Guide',
    date: 'April 22, 2026',
    readTime: '4 min read',
    image: '/images/brass_flats.png',
    content: `
      <h2>What is Nickel Silver?</h2>
      <p>Nickel silver (also called German silver) is an alloy of copper, zinc and nickel. It contains no silver despite its silvery appearance.</p>

      <h3>Composition</h3>
      <p>Typical: 60% Copper, 20% Nickel, 20% Zinc. The nickel content gives it a silvery-white appearance and superior corrosion resistance compared to standard brass.</p>

      <h3>Key Advantages of Nickel Silver</h3>
      <ul>
        <li>Higher corrosion resistance than brass</li>
        <li>Better spring properties</li>
        <li>Attractive silver appearance without plating</li>
        <li>Good electrical resistivity (used in resistors)</li>
      </ul>

      <h3>Applications</h3>
      <ul>
        <li>Cutlery and tableware (EPNS — Electro-Plated Nickel Silver)</li>
        <li>Musical instruments (flutes, clarinets)</li>
        <li>Costume jewelry and accessories</li>
        <li>Precision resistors and control components</li>
      </ul>

      <p>Laxmi Metals is a stockist of Nickel Silver sheets, rods and strips. Contact us for pricing: sales@laxmimetals.co</p>
    `,
  },
  {
    id: 7,
    slug: 'aluminium-supplier-ahmedabad-india',
    title: 'Premium Aluminium Sheets and Extrusions in Ahmedabad | Laxmi Metals',
    excerpt: 'Laxmi Metals is the leading supplier of Aluminium Sheets, Rods, and Channels in Ahmedabad. Discover how our high-quality aluminium products can benefit your construction and fabrication projects.',
    category: 'Company News',
    date: 'July 1, 2026',
    readTime: '4 min read',
    image: '/images/aluminium_sheet.png',
    content: `
      <img src="/logo.svg" alt="Laxmi Metals Logo" style="height: 48px; margin-bottom: 24px; display: block;" />
      <h2>Why Choose Aluminium for Your Next Project?</h2>
      <p>Aluminium is prized for its exceptional strength-to-weight ratio, corrosion resistance, and malleability. At <strong>Laxmi Metals</strong>, we are proud to be the premier supplier of high-quality aluminium products in Ahmedabad and across India.</p>
      
      <h3>Our Range of Aluminium Products</h3>
      <ul>
        <li><strong>Aluminium Sheets:</strong> Perfect for aerospace, automotive, and architectural applications. Our sheets offer unmatched formability.</li>
        <li><strong>Aluminium Rods:</strong> Available in round, square, and hexagonal sections, ideal for precision machining and structural components.</li>
        <li><strong>Aluminium Flats & Channels:</strong> Essential for structural framing, support brackets, and sliding tracks.</li>
      </ul>
      
      <h2>Your Trusted Partner in Ahmedabad</h2>
      <p>Finding a reliable metal stockist is crucial for keeping your projects on time and under budget. <strong>Laxmi Metals</strong> has over 55+ years of experience serving the industry.</p>
      
      <div style="background: var(--blue-pale); padding: 24px; border-radius: 8px; border-left: 4px solid var(--blue-primary); margin-top: 32px;">
        <h3 style="margin-top: 0;">Contact Laxmi Metals Today</h3>
        <p><strong>Phone / WhatsApp:</strong> <a href="https://wa.me/919426470442">+91 94264 70442</a></p>
        <p><strong>Email:</strong> <a href="mailto:sales@laxmimetals.co">sales@laxmimetals.co</a></p>
        
        <h4 style="margin-top: 16px;">Our Locations (Ahmedabad, Gujarat):</h4>
        <p style="margin-bottom: 8px;"><strong>Main Shop:</strong><br/>1562, Patel Vas, Bardolpura, O/S. Dariyapur Gate, Ahmedabad 380004</p>
        <p><strong>Branch Office:</strong><br/>G-A/22, Aust Vinayak Complex, Nr. Ramji Mandir, Bardolpura, O/S. Dariyapur Gate, Ahmedabad 380004</p>
      </div>
    `,
  },
  {
    id: 8,
    slug: 'top-copper-brass-supplier-gujarat',
    title: 'Top Copper and Brass Supplier in Gujarat for Industrial Needs',
    excerpt: 'Searching for the best Copper Wire, Brass Pipes, and Aggarwal Brass Sheets in Gujarat? Laxmi Metals offers unmatched quality and ready stock for immediate delivery.',
    category: 'Buying Guide',
    date: 'June 28, 2026',
    readTime: '5 min read',
    image: '/images/copper_flat_1.png',
    content: `
      <img src="/logo.svg" alt="Laxmi Metals Logo" style="height: 48px; margin-bottom: 24px; display: block;" />
      <h2>The Preferred Choice for Copper and Brass in Gujarat</h2>
      <p>For over four decades, <strong>Laxmi Metals</strong> has stood as the pillar of non-ferrous metal supply in Gujarat. We cater to thousands of clients requiring top-tier <strong>Copper</strong> and <strong>Brass</strong> materials.</p>
      
      <h3>Featured Premium Products</h3>
      <ul>
        <li><strong>Copper Wire & Fittings:</strong> With 99.9% purity, our copper products guarantee maximum electrical and thermal conductivity.</li>
        <li><strong>Aggarwal Brass Sheets:</strong> We stock the benchmark Aggarwal imported brass sheets, famous for their flawless finish and precise thickness.</li>
        <li><strong>Brass Pipes & Rods:</strong> Highly machinable and durable for plumbing, hydraulic systems, and CNC machining.</li>
      </ul>
      
      <h2>Ready Stock and Pan-India Delivery</h2>
      <p>We understand that lead times can break a project. That's why Laxmi Metals maintains extensive inventories at our Ahmedabad warehouses to ensure immediate dispatch.</p>
      
      <div style="background: var(--blue-pale); padding: 24px; border-radius: 8px; border-left: 4px solid var(--blue-primary); margin-top: 32px;">
        <h3 style="margin-top: 0;">Get an Instant Quote</h3>
        <p><strong>Phone / WhatsApp:</strong> <a href="https://wa.me/919426470442">+91 94264 70442</a></p>
        <p><strong>Email:</strong> <a href="mailto:sales@laxmimetals.co">sales@laxmimetals.co</a></p>
        
        <h4 style="margin-top: 16px;">Visit Us in Ahmedabad:</h4>
        <p style="margin-bottom: 8px;"><strong>Main Shop:</strong><br/>1562, Patel Vas, Bardolpura, O/S. Dariyapur Gate, Ahmedabad 380004</p>
        <p><strong>Branch Office:</strong><br/>G-A/22, Aust Vinayak Complex, Nr. Ramji Mandir, Bardolpura, O/S. Dariyapur Gate, Ahmedabad 380004</p>
      </div>
    `,
  }
];

export { blogPosts };

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog — Laxmi Metals | Metal Industry Insights & Guides';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="blog-page">
      {/* Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="section-label">Knowledge Center</p>
          <h1 className="page-hero-title">Metal Industry <span>Blog</span></h1>
          <p className="page-hero-sub">
            Expert guides, technical articles and buying tips for copper, brass and other
            non-ferrous metals. Stay informed with Laxmi Metals.
          </p>
        </div>
      </div>

      <div className="container blog-content">
        {/* Featured post */}
        <div className="blog-featured">
          <Link to={`/blog/${blogPosts[0].slug}`} className="featured-post-link">
            <div className="featured-post card">
              <div className="featured-img-wrap">
                <img src={blogPosts[0].image} alt={blogPosts[0].title} className="featured-img" />
              </div>
              <div className="featured-info">
                <span className="post-category"><Tag size={12} /> {blogPosts[0].category}</span>
                <h2 className="featured-title">{blogPosts[0].title}</h2>
                <p className="featured-excerpt">{blogPosts[0].excerpt}</p>
                <div className="post-meta">
                  <span><Calendar size={13} /> {blogPosts[0].date}</span>
                  <span><Clock size={13} /> {blogPosts[0].readTime}</span>
                </div>
                <span className="read-more-link">Read Article <ArrowRight size={14} /></span>
              </div>
            </div>
          </Link>
        </div>

        {/* Grid */}
        <div className="blog-grid">
          {blogPosts.slice(1).map(post => (
            <Link key={post.id} to={`/blog/${post.slug}`} className="blog-card-link">
              <article className="blog-card card">
                <div className="blog-card-img-wrap">
                  <img src={post.image} alt={post.title} className="blog-card-img" />
                </div>
                <div className="blog-card-info">
                  <span className="post-category"><Tag size={11} /> {post.category}</span>
                  <h3 className="blog-card-title">{post.title}</h3>
                  <p className="blog-card-excerpt">{post.excerpt}</p>
                  <div className="post-meta">
                    <span><Calendar size={12} /> {post.date}</span>
                    <span><Clock size={12} /> {post.readTime}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* SEO note */}
        <div className="blog-seo-strip">
          <p>Looking for specific metal products? <Link to="/products">Browse our full catalog</Link> or <a href="https://wa.me/919426470442" target="_blank" rel="noopener noreferrer">chat with us on WhatsApp</a> for instant quotes.</p>
        </div>
      </div>
    </main>
  );
}
