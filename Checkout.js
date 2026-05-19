import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Checkout.css';

const STEPS = ['Shipping', 'Payment', 'Review'];

export default function Checkout() {
  const { cart, cartTotal, cartDispatch } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [shipping, setShipping] = useState({ firstName: '', lastName: '', email: '', phone: '', address: '', city: '', state: '', zip: '', country: 'India' });
  const [payment, setPayment] = useState({ cardName: '', cardNum: '', expiry: '', cvv: '' });

  const shippingCost = cartTotal >= 150 ? 0 : 12;
  const tax = parseFloat((cartTotal * 0.08).toFixed(2));
  const total = (cartTotal + shippingCost + tax).toFixed(2);

  if (cart.items.length === 0) { navigate('/cart'); return null; }

  const handleShippingChange = e => setShipping({ ...shipping, [e.target.name]: e.target.value });
  const handlePaymentChange = e => setPayment({ ...payment, [e.target.name]: e.target.value });

  const handleNext = () => {
    if (step === 0) {
      if (!shipping.firstName || !shipping.email || !shipping.address) return alert('Please fill all required fields.');
    }
    if (step < 2) setStep(step + 1);
  };

  const handlePlaceOrder = () => {
    if (!payment.cardNum || !payment.expiry || !payment.cvv) return alert('Please fill payment details.');
    setLoading(true);
    setTimeout(() => {
      cartDispatch({ type: 'CLEAR_CART' });
      navigate('/order-success');
    }, 1800);
  };

  return (
    <div className="checkout-page page-enter">
      <div className="container">
        <div className="checkout-layout">
          <div className="checkout-main">
            <div className="checkout-steps">
              {STEPS.map((s, i) => (
                <div key={s} className={`checkout-step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                  <span className="step-num">{i < step ? '✓' : i + 1}</span>
                  <span>{s}</span>
                </div>
              ))}
            </div>

            {step === 0 && (
              <div className="checkout-form">
                <h2>Shipping Information</h2>
                <div className="form-row">
                  <div className="form-field">
                    <label>First Name *</label>
                    <input name="firstName" value={shipping.firstName} onChange={handleShippingChange} placeholder="Jane" />
                  </div>
                  <div className="form-field">
                    <label>Last Name *</label>
                    <input name="lastName" value={shipping.lastName} onChange={handleShippingChange} placeholder="Doe" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>Email *</label>
                    <input name="email" type="email" value={shipping.email} onChange={handleShippingChange} placeholder="jane@email.com" />
                  </div>
                  <div className="form-field">
                    <label>Phone</label>
                    <input name="phone" value={shipping.phone} onChange={handleShippingChange} placeholder="+91 98765 43210" />
                  </div>
                </div>
                <div className="form-field full">
                  <label>Address *</label>
                  <input name="address" value={shipping.address} onChange={handleShippingChange} placeholder="123 Fashion Street" />
                </div>
                <div className="form-row three">
                  <div className="form-field">
                    <label>City</label>
                    <input name="city" value={shipping.city} onChange={handleShippingChange} placeholder="Bengaluru" />
                  </div>
                  <div className="form-field">
                    <label>State</label>
                    <input name="state" value={shipping.state} onChange={handleShippingChange} placeholder="Karnataka" />
                  </div>
                  <div className="form-field">
                    <label>ZIP</label>
                    <input name="zip" value={shipping.zip} onChange={handleShippingChange} placeholder="560001" />
                  </div>
                </div>
                <button className="btn-primary form-next" onClick={handleNext}>Continue to Payment →</button>
              </div>
            )}

            {step === 1 && (
              <div className="checkout-form">
                <h2>Payment Details</h2>
                <div className="card-icons">
                  {['Visa', 'MC', 'Amex', 'PayPal'].map(c => <span key={c} className="card-icon">{c}</span>)}
                </div>
                <div className="form-field full">
                  <label>Name on Card</label>
                  <input name="cardName" value={payment.cardName} onChange={handlePaymentChange} placeholder="Jane Doe" />
                </div>
                <div className="form-field full">
                  <label>Card Number</label>
                  <input name="cardNum" value={payment.cardNum} onChange={handlePaymentChange} placeholder="4242 4242 4242 4242" maxLength={19} />
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>Expiry Date</label>
                    <input name="expiry" value={payment.expiry} onChange={handlePaymentChange} placeholder="MM/YY" maxLength={5} />
                  </div>
                  <div className="form-field">
                    <label>CVV</label>
                    <input name="cvv" value={payment.cvv} onChange={handlePaymentChange} placeholder="•••" maxLength={4} type="password" />
                  </div>
                </div>
                <div className="form-nav">
                  <button className="btn-outline" onClick={() => setStep(0)}>← Back</button>
                  <button className="btn-primary form-next" onClick={handleNext}>Review Order →</button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="checkout-form">
                <h2>Review Order</h2>
                <div className="review-section">
                  <h4>Shipping to</h4>
                  <p>{shipping.firstName} {shipping.lastName}</p>
                  <p>{shipping.address}, {shipping.city}</p>
                  <p>{shipping.email}</p>
                </div>
                <div className="review-items">
                  {cart.items.map(item => (
                    <div key={`${item.id}-${item.selectedSize}`} className="review-item">
                      <img src={item.image} alt={item.name} />
                      <div>
                        <p className="review-name">{item.name}</p>
                        <p className="review-meta">{item.selectedColor} · Size {item.selectedSize} · Qty {item.quantity}</p>
                      </div>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="form-nav">
                  <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
                  <button
                    className="btn-primary form-next"
                    onClick={handlePlaceOrder}
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : `Place Order · $${total}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="checkout-sidebar">
            <h3>Order Summary</h3>
            <div className="co-items">
              {cart.items.map(item => (
                <div key={`${item.id}-${item.selectedSize}`} className="co-item">
                  <div className="co-img-wrap">
                    <img src={item.image} alt={item.name} />
                    <span className="co-qty">{item.quantity}</span>
                  </div>
                  <div>
                    <p className="co-name">{item.name}</p>
                    <p className="co-meta">{item.selectedSize} · {item.selectedColor}</p>
                  </div>
                  <span className="co-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="co-totals">
              <div className="co-line"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
              <div className="co-line"><span>Shipping</span><span>{shippingCost === 0 ? 'Free' : `$${shippingCost}`}</span></div>
              <div className="co-line"><span>Tax</span><span>${tax}</span></div>
              <div className="co-line total"><span>Total</span><span>${total}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
