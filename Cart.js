import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

export default function Cart() {
  const { cart, cartDispatch, cartTotal, applyPromoCode, removePromoCode, discount, promoCode, promoError, discountedTotal } = useCart();
  const navigate = useNavigate();

  const [inputCode, setInputCode] = useState('');

  const shipping = cartTotal >= 150 ? 0 : 12;
  const tax = parseFloat((cartTotal * 0.08).toFixed(2));
  const total = discountedTotal + shipping + tax;

  if (cart.items.length === 0) return (
    <div className="empty-state page-enter">
      <div className="empty-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
      </div>
      <h2>Your cart is empty</h2>
      <p>Start building your wardrobe.</p>
      <Link to="/shop" className="btn-primary">Continue Shopping</Link>
    </div>
  );

  return (
    <div className="cart-page page-enter">
      <div className="container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
          <span>{cart.items.reduce((s, i) => s + i.quantity, 0)} item{cart.items.reduce((s, i) => s + i.quantity, 0) !== 1 ? 's' : ''}</span>
        </div>
        <div className="cart-layout">
          <div className="cart-items">
            {cart.items.map(item => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="cart-item">
                <Link to={`/product/${item.id}`} className="cart-item-img">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-details">
                  <div className="cart-item-top">
                    <div>
                      <p className="cart-item-brand">{item.brand}</p>
                      <h3 className="cart-item-name">{item.name}</h3>
                      <p className="cart-item-meta">{item.selectedColor} · Size {item.selectedSize}</p>
                    </div>
                    <button
                      className="cart-item-remove"
                      onClick={() => cartDispatch({ type: 'REMOVE_FROM_CART', payload: { id: item.id, selectedSize: item.selectedSize, selectedColor: item.selectedColor } })}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  </div>
                  <div className="cart-item-bottom">
                    <div className="cart-qty">
                      <button onClick={() => cartDispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, selectedSize: item.selectedSize, selectedColor: item.selectedColor, quantity: item.quantity - 1 } })}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => cartDispatch({ type: 'UPDATE_QUANTITY', payload: { id: item.id, selectedSize: item.selectedSize, selectedColor: item.selectedColor, quantity: item.quantity + 1 } })}>+</button>
                    </div>
                    <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-lines">
              <div className="summary-line"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>

              {discount > 0 && (
                <div className="summary-line">
                  <span>Discount ({discount}%)</span>
                  <span>−${(cartTotal * discount / 100).toFixed(2)}</span>
                </div>
              )}

              <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping}`}</span></div>
              <div className="summary-line"><span>Estimated Tax</span><span>${tax}</span></div>
              {cartTotal < 150 && <p className="free-ship-note">Add ${(150 - cartTotal).toFixed(2)} more for free shipping</p>}
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="promo-code">
              <input
                type="text"
                placeholder="Promo code"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
              />
              <button onClick={() => applyPromoCode(inputCode)}>Apply</button>
            </div>

            {promoError && <p className="promo-error">{promoError}</p>}
            {discount > 0 && (
              <p className="promo-success">
                ✅ {promoCode} applied — {discount}% off!
                <span className="promo-remove" onClick={removePromoCode}> ✕ Remove</span>
              </p>
            )}

            <button className="btn-primary checkout-btn" onClick={() => navigate('/checkout')}>
              Proceed to Checkout
            </button>
            <Link to="/shop" className="continue-shopping">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

