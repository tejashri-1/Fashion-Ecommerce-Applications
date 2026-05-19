import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cartDispatch, wishlist, wishlistDispatch } = useCart();

  const product = products.find(p => p.id === parseInt(id));
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const [tab, setTab] = useState('details');

  const related = products.filter(p => p.category === product?.category && p.id !== product?.id).slice(0, 4);
  const isWishlisted = wishlist.includes(product?.id);

  useEffect(() => { window.scrollTo(0, 0); setSelectedSize(''); setSelectedColorIdx(0); setSelectedImg(0); setAdded(false); }, [id]);

  if (!product) return <div className="not-found"><h2>Product not found</h2><Link to="/shop">← Back to Shop</Link></div>;

  const handleAddToCart = () => {
    if (!selectedSize) { setSizeError(true); return; }
    setSizeError(false);
    cartDispatch({
      type: 'ADD_TO_CART',
      payload: {
        id: product.id, name: product.name, brand: product.brand,
        price: product.price, image: product.image,
        selectedSize, selectedColor: product.colorNames[selectedColorIdx],
        quantity
      }
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : null;

  return (
    <div className="product-detail page-enter">
      <div className="pd-breadcrumb">
        <div className="container">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / <Link to={`/shop/${product.category}`}>{product.category.charAt(0).toUpperCase() + product.category.slice(1)}</Link> / <span>{product.name}</span>
        </div>
      </div>

      <div className="container">
        <div className="pd-layout">
          {/* Images */}
          <div className="pd-images">
            <div className="pd-thumbnails">
              {product.images.map((img, i) => (
                <button key={i} className={`pd-thumb ${selectedImg === i ? 'active' : ''}`} onClick={() => setSelectedImg(i)}>
                  <img src={img} alt={`${product.name} view ${i + 1}`} />
                </button>
              ))}
            </div>
            <div className="pd-main-image">
              <img src={product.images[selectedImg]} alt={product.name} />
              <div className="pd-image-tags">
                {product.tags.map(t => <span key={t} className={`tag tag-${t}`}>{t === 'bestseller' ? 'Best Seller' : t}</span>)}
              </div>
              <button
                className={`pd-wishlist-btn ${isWishlisted ? 'active' : ''}`}
                onClick={() => wishlistDispatch({ type: 'TOGGLE_WISHLIST', payload: product.id })}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="pd-info">
            <p className="pd-brand">{product.brand}</p>
            <h1 className="pd-title">{product.name}</h1>
            <div className="pd-rating">
              <span className="stars">{'★'.repeat(Math.floor(product.rating))}</span>
              <span className="pd-reviews">{product.rating} ({product.reviews} reviews)</span>
            </div>
            <div className="pd-price">
              <span className="pd-current-price">${product.price}</span>
              {product.originalPrice && <>
                <span className="pd-original-price">${product.originalPrice}</span>
                <span className="pd-discount-badge">-{discount}%</span>
              </>}
            </div>

            {/* Color */}
            <div className="pd-option-group">
              <div className="pd-option-label">
                <span>Color</span><span className="pd-selected-val">{product.colorNames[selectedColorIdx]}</span>
              </div>
              <div className="pd-colors">
                {product.colors.map((c, i) => (
                  <button
                    key={i}
                    className={`pd-color-btn ${selectedColorIdx === i ? 'active' : ''}`}
                    style={{ background: c }}
                    onClick={() => setSelectedColorIdx(i)}
                    title={product.colorNames[i]}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="pd-option-group">
              <div className="pd-option-label">
                <span>Size</span>
                {sizeError && <span className="pd-error">Please select a size</span>}
              </div>
              <div className="pd-sizes">
                {product.sizes.map(s => (
                  <button
                    key={s}
                    className={`pd-size-btn ${selectedSize === s ? 'active' : ''}`}
                    onClick={() => { setSelectedSize(s); setSizeError(false); }}
                  >{s}</button>
                ))}
              </div>
              <a href="#" className="size-guide-link">Size Guide →</a>
            </div>

            {/* Quantity */}
            <div className="pd-option-group">
              <div className="pd-option-label"><span>Quantity</span></div>
              <div className="pd-quantity">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
            </div>

            {/* Actions */}
            <div className="pd-actions">
              <button
                className={`btn-primary pd-add-btn ${added ? 'added' : ''}`}
                onClick={handleAddToCart}
              >
                {added ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
              <button className="btn-outline pd-cart-btn" onClick={() => { handleAddToCart(); navigate('/cart'); }}>
                Buy Now
              </button>
            </div>

            {/* Tabs */}
            <div className="pd-tabs">
              {['details', 'shipping', 'returns'].map(t => (
                <button key={t} className={`pd-tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
            <div className="pd-tab-content">
              {tab === 'details' && <p>{product.description}</p>}
              {tab === 'shipping' && <p>Complimentary standard shipping on all orders over $150. Express shipping available at checkout. Orders ship within 1-2 business days.</p>}
              {tab === 'returns' && <p>Free returns within 30 days of delivery on all full-price items. Items must be unworn with original tags attached. Sale items are final sale.</p>}
            </div>

            {/* Trust */}
            <div className="pd-trust">
              <div className="trust-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                <span>Secure Checkout</span>
              </div>
              <div className="trust-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                <span>Free Shipping $150+</span>
              </div>
              <div className="trust-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                <span>30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="pd-related">
          <div className="container">
            <h2>You May Also Like</h2>
            <div className="products-grid">
              {related.map((p, i) => <ProductCard key={p.id} product={p} style={{ animationDelay: `${i * 0.1}s` }} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
