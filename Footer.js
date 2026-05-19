import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h2>LUMAUX</h2>
          <p>Elevated fashion for the discerning wardrobe. Curated with intention, designed to endure.</p>
          <div className="footer-social">
            {['Instagram', 'Pinterest', 'TikTok'].map(s => (
              <a key={s} href="#" aria-label={s}>{s}</a>
            ))}
          </div>
        </div>
        <div className="footer-links">
          <div className="footer-col">
            <h4>Shop</h4>
            <Link to="/shop/women">Women</Link>
            <Link to="/shop/men">Men</Link>
            <Link to="/shop/shoes">Shoes</Link>
            <Link to="/shop/accessories">Accessories</Link>
            <Link to="/shop?tag=sale">Sale</Link>
          </div>
          <div className="footer-col">
            <h4>Help</h4>
            <a href="#">Sizing Guide</a>
            <a href="#">Shipping & Returns</a>
            <a href="#">FAQ</a>
            <a href="#">Contact Us</a>
            <a href="#">Track Order</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#">Our Story</a>
            <a href="#">Sustainability</a>
            <a href="#">Careers</a>
            <a href="#">Press</a>
          </div>
        </div>
        <div className="footer-newsletter">
          <h4>The Edit</h4>
          <p>New arrivals, curated edits, and exclusive access.</p>
          {subscribed ? (
            <p className="subscribed-msg">Thank you for subscribing.</p>
          ) : (
            <form onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 LUMAUX. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Settings</a>
        </div>
        <div className="footer-payments">
          {['Visa', 'MC', 'Amex', 'PayPal'].map(p => (
            <span key={p} className="payment-badge">{p}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}

