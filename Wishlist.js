import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Cart.css';

export default function Wishlist() {
  const { wishlist } = useCart();
  const wishlisted = products.filter(p => wishlist.includes(p.id));

  if (wishlisted.length === 0) return (
    <div className="empty-state page-enter">
      <div className="empty-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </div>
      <h2>Your wishlist is empty</h2>
      <p>Save pieces you love to come back to later.</p>
      <Link to="/shop" className="btn-primary">Explore the Collection</Link>
    </div>
  );

  return (
    <div className="wishlist-page page-enter">
      <div className="container">
        <div className="cart-header">
          <h1>Wishlist</h1>
          <span>{wishlisted.length} piece{wishlisted.length !== 1 ? 's' : ''}</span>
        </div>
        <div className="products-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
          {wishlisted.map((p, i) => <ProductCard key={p.id} product={p} style={{ animationDelay: `${i * 0.1}s` }} />)}
        </div>
      </div>
    </div>
  );
}
