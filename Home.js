import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const HERO_BG = "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&q=85";
const LOOKBOOK_1 = "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80";
const LOOKBOOK_2 = "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80";
const LOOKBOOK_3 = "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80";

const featured = products.filter(p => p.tags.includes('bestseller')).slice(0, 4);
const newArrivals = products.filter(p => p.tags.includes('new')).slice(0, 3);

export default function Home() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="home page-enter">
      {/* Hero */}
      <section className="hero" style={{ backgroundImage: `url(${HERO_BG})` }}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-eyebrow">New Collection — SS 2024</span>
          <h1>The Art of<br/>Considered Dressing</h1>
          <p>Refined pieces for a curated wardrobe.</p>
          <div className="hero-ctas">
            <Link to="/shop" className="btn-primary">Shop Now</Link>
            <Link to="/shop/women" className="btn-outline hero-outline">Women's Edit</Link>
          </div>
        </div>
        <div className="hero-scroll">Scroll</div>
      </section>

      {/* Category Bar */}
      <section className="category-strip">
        <div className="container">
          {[
            { label: 'Women', to: '/shop/women', img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80' },
            { label: 'Men', to: '/shop/men', img: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&q=80' },
            { label: 'Shoes', to: '/shop/shoes', img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&q=80' },
            { label: 'Accessories', to: '/shop/accessories', img: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&q=80' },
          ].map(c => (
            <Link key={c.label} to={c.to} className="category-tile">
              <img src={c.img} alt={c.label} />
              <div className="category-tile-overlay" />
              <span>{c.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="section featured-section">
        <div className="container">
          <div className="section-header">
            <h2>Best Sellers</h2>
            <Link to="/shop" className="section-link">View All →</Link>
          </div>
          <div className="products-grid">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook Banner */}
      <section className="lookbook-banner">
        <div className="lookbook-text">
          <span className="lookbook-eyebrow">The Lookbook</span>
          <h2>Dressed for the<br/>Season Ahead</h2>
          <Link to="/shop" className="btn-outline">Explore the Edit</Link>
        </div>
        <div className="lookbook-images">
          <img src={LOOKBOOK_1} alt="Lookbook 1" className="lb-img lb-1" />
          <img src={LOOKBOOK_2} alt="Lookbook 2" className="lb-img lb-2" />
          <img src={LOOKBOOK_3} alt="Lookbook 3" className="lb-img lb-3" />
        </div>
      </section>

      {/* New Arrivals */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>New Arrivals</h2>
            <Link to="/shop?tag=new" className="section-link">See All New →</Link>
          </div>
          <div className="products-grid three-col">
            {newArrivals.map((p, i) => (
              <ProductCard key={p.id} product={p} style={{ animationDelay: `${i * 0.12}s` }} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="values-section">
        <div className="container">
          <div className="values-grid">
            {[
              { icon: '✦', title: 'Craftsmanship', desc: 'Every piece is made in partnership with heritage ateliers across Europe.' },
              { icon: '◈', title: 'Sustainability', desc: 'Responsibly sourced materials and ethical production at every step.' },
              { icon: '⊕', title: 'Timelessness', desc: 'Pieces designed to transcend seasons, not follow them.' },
              { icon: '◻', title: 'Free Returns', desc: '30-day free returns on all full-price orders, no questions asked.' },
            ].map(v => (
              <div key={v.title} className="value-item">
                <span className="value-icon">{v.icon}</span>
                <h4>{v.title}</h4>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
