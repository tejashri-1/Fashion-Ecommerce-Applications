import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './OrderSuccess.css';

export default function OrderSuccess() {
  const orderId = `LX${Math.random().toString(36).slice(2, 8).toUpperCase()}`;

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="order-success page-enter">
      <div className="success-container">
        <div className="success-check">
          <svg viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="26" cy="26" r="25" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M16 26l7 7 13-13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <h1>Order Confirmed</h1>
        <p className="success-subtitle">Thank you for your order. You'll receive a confirmation email shortly.</p>
        <div className="success-order-id">
          <span>Order ID</span>
          <strong>#{orderId}</strong>
        </div>
        <div className="success-timeline">
          {[
            { label: 'Order Placed', date: 'Today', done: true },
            { label: 'Processing', date: '1-2 days', done: false },
            { label: 'Shipped', date: '2-4 days', done: false },
            { label: 'Delivered', date: '4-7 days', done: false },
          ].map((t, i) => (
            <div key={t.label} className={`timeline-item ${t.done ? 'done' : ''}`}>
              <div className="timeline-dot" />
              {i < 3 && <div className="timeline-line" />}
              <div className="timeline-info">
                <span className="timeline-label">{t.label}</span>
                <span className="timeline-date">{t.date}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="success-actions">
          <Link to="/" className="btn-primary">Continue Shopping</Link>
          <Link to="/shop" className="btn-outline">Explore New Arrivals</Link>
        </div>
      </div>
    </div>
  );
}
