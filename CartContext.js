import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existing = state.items.find(
        i => i.id === action.payload.id && i.selectedSize === action.payload.selectedSize && i.selectedColor === action.payload.selectedColor
      );
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.payload.id && i.selectedSize === action.payload.selectedSize && i.selectedColor === action.payload.selectedColor
              ? { ...i, quantity: i.quantity + 1 }
              : i
          )
        };
      }
      return { ...state, items: [...state.items, { ...action.payload, quantity: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, items: state.items.filter(i => !(i.id === action.payload.id && i.selectedSize === action.payload.selectedSize && i.selectedColor === action.payload.selectedColor)) };
    case 'UPDATE_QUANTITY':
      if (action.payload.quantity === 0) {
        return { ...state, items: state.items.filter(i => !(i.id === action.payload.id && i.selectedSize === action.payload.selectedSize && i.selectedColor === action.payload.selectedColor)) };
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.payload.id && i.selectedSize === action.payload.selectedSize && i.selectedColor === action.payload.selectedColor
            ? { ...i, quantity: action.payload.quantity }
            : i
        )
      };
    case 'CLEAR_CART':
      return { ...state, items: [] };
    default:
      return state;
  }
};

const wishlistReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_WISHLIST':
      return state.includes(action.payload)
        ? state.filter(id => id !== action.payload)
        : [...state, action.payload];
    default:
      return state;
  }
};

// ✅ PROMO CODES LIST — add/remove codes here
const PROMO_CODES = {
  'LUMAUX10': 10,
  'LUMAUX20': 20,
  'SAVE50':   50,
};

export function CartProvider({ children }) {
  const [cart, cartDispatch] = useReducer(cartReducer, { items: [] }, () => {
    try {
      const stored = localStorage.getItem('fashion_cart');
      return stored ? JSON.parse(stored) : { items: [] };
    } catch { return { items: [] }; }
  });

  const [wishlist, wishlistDispatch] = useReducer(wishlistReducer, [], () => {
    try {
      const stored = localStorage.getItem('fashion_wishlist');
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });

  // ✅ PROMO CODE STATE — added below existing state
  const [promoCode, setPromoCode]   = useState('');
  const [discount, setDiscount]     = useState(0);
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    localStorage.setItem('fashion_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('fashion_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const cartCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  const cartTotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  // ✅ PROMO CODE LOGIC
  const applyPromoCode = (code) => {
    const upper = code.toUpperCase().trim();
    if (PROMO_CODES[upper]) {
      setDiscount(PROMO_CODES[upper]);
      setPromoCode(upper);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code');
      setDiscount(0);
      setPromoCode('');
    }
  };

  const removePromoCode = () => {
    setPromoCode('');
    setDiscount(0);
    setPromoError('');
  };

  // ✅ DISCOUNTED TOTAL
  const discountedTotal = cartTotal - (cartTotal * discount / 100);

  return (
    <CartContext.Provider value={{
      // — existing values unchanged —
      cart, cartDispatch,
      wishlist, wishlistDispatch,
      cartCount, cartTotal,
      // — new promo code values —
      promoCode, discount, promoError,
      applyPromoCode, removePromoCode,
      discountedTotal,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);