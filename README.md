# LUMAUX — Fashion E-Commerce App

A full-stack ready, production-quality fashion e-commerce React application with a luxury editorial aesthetic.

## Features

- **Homepage** — Hero banner, category navigation, bestsellers grid, lookbook section, new arrivals, brand values
- **Shop Page** — Filter by category, brand, price range; sort by featured/price/rating/newest; keyword search
- **Product Detail** — Image gallery, color/size/quantity selectors, add to cart, wishlist toggle, related products
- **Cart** — Quantity management, remove items, promo code input, shipping & tax calculation
- **Wishlist** — Persisted to localStorage, toggle from any product card or detail page
- **Checkout** — 3-step flow (Shipping → Payment → Review), order placement simulation
- **Order Success** — Confirmation with animated timeline

## Tech Stack

- React 18 + React Router v6
- Context API for cart & wishlist state
- LocalStorage persistence
- Google Fonts (Cormorant Garamond + Jost)
- Unsplash for product imagery
- 100% CSS (no component library)

## Getting Started

```bash
npm install
npm start
```

App runs at http://localhost:3000

## Project Structure

```
src/
  components/     # Navbar, Footer, ProductCard
  context/        # CartContext (cart + wishlist state)
  data/           # products.js (12 products)
  pages/          # Home, Shop, ProductDetail, Cart, Wishlist, Checkout, OrderSuccess
  styles/         # global.css
```

## Customization

- Add real products in `src/data/products.js`
- Connect to a backend API by replacing localStorage with API calls in `CartContext.js`
- Add authentication by wrapping protected routes
- Integrate Stripe/Razorpay by replacing the mock payment in `Checkout.js`
