import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product, style }) {
  const { wishlist, wishlistDispatch } = useCart();
  const [hovered, setHovered] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <div
      className="product-card"
      style={style}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="product-card-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className={`product-card-img ${hovered && product.images[1] ? 'hide' : ''}`}
          loading="lazy"
        />
        {product.images[1] && (
          <img
            src={product.images[1]}
            alt={product.name}
            className={`product-card-img hover-img ${hovered ? 'show' : ''}`}
            loading="lazy"
          />
        )}
        <div className="product-card-tags">
          {product.tags.map(tag => (
            <span key={tag} className={`tag tag-${tag}`}>{tag === 'bestseller' ? 'Best Seller' : tag}</span>
          ))}
          {discount && <span className="tag tag-sale">-{discount}%</span>}
        </div>
        <button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => { e.preventDefault(); wishlistDispatch({ type: 'TOGGLE_WISHLIST', payload: product.id }); }}
          aria-label="Toggle wishlist"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </Link>
      <Link to={`/product/${product.id}`} className="product-card-info">
        <p className="product-brand">{product.brand}</p>
        <h3 className="product-name">{product.name}</h3>
        <div className="product-meta">
          <div className="product-colors">
            {product.colors.slice(0, 4).map((c, i) => (
              <span key={i} className="color-dot" style={{ background: c }} title={product.colorNames[i]} />
            ))}
          </div>
          <div className="product-price">
            <span className="price-current">${product.price}</span>
            {product.originalPrice && <span className="price-original">${product.originalPrice}</span>}
          </div>
        </div>
        <div className="product-rating">
          <span className="stars">{'★'.repeat(Math.floor(product.rating))}</span>
          <span className="review-count">({product.reviews})</span>
        </div>
      </Link>
    </div>
  );
}
