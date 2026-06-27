
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import cartService from '../services/cart.service';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load cart from localStorage on mount for non-authenticated users
  useEffect(() => {
    if (!isAuthenticated) {
      const savedCart = localStorage.getItem('localCart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      }
    }
  }, [isAuthenticated]);

  // Save cart to localStorage when it changes for non-authenticated users
  useEffect(() => {
    if (!isAuthenticated) {
      localStorage.setItem('localCart', JSON.stringify(cartItems));
    }
  }, [cartItems, isAuthenticated]);

  const cartCount = cartItems.reduce((sum, item) => sum + (item.quantity || 0), 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
    0
  );

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const data = await cartService.getCart();
      setCartItems(data.items || data.cart?.items || data || []);
    } catch (err) {
      console.error('Failed to fetch cart:', err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  const addToCart = async (productOrId, quantity = 1) => {
    if (isAuthenticated) {
      try {
        const productId = typeof productOrId === 'object' ? productOrId.id : productOrId;
        const data = await cartService.addToCart(productId, quantity);
        setCartItems(data.items || data.cart?.items || data || []);
        return data;
      } catch (err) {
        throw err;
      }
    } else {
      // Local cart
      const product = typeof productOrId === 'object' ? productOrId : null;
      if (!product) return;

      setCartItems(prev => {
        const existing = prev.find(item => item.id === product.id);
        if (existing) {
          return prev.map(item =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { ...product, quantity }];
      });
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (isAuthenticated) {
      try {
        const data = await cartService.updateItem(itemId, quantity);
        setCartItems(data.items || data.cart?.items || data || []);
      } catch (err) {
        throw err;
      }
    } else {
      // Local cart
      setCartItems(prev =>
        prev.map(item =>
          item.id === itemId
            ? { ...item, quantity: Math.max(1, quantity) }
            : item
        )
      );
    }
  };

  const removeFromCart = async (itemId) => {
    if (isAuthenticated) {
      try {
        const data = await cartService.removeItem(itemId);
        setCartItems(data.items || data.cart?.items || data || []);
      } catch (err) {
        throw err;
      }
    } else {
      // Local cart
      setCartItems(prev => prev.filter(item => item.id !== itemId));
    }
  };

  const clearCart = async () => {
    if (isAuthenticated) {
      try {
        await cartService.clearCart();
        setCartItems([]);
      } catch (err) {
        throw err;
      }
    } else {
      setCartItems([]);
      localStorage.removeItem('localCart');
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        loading,
        fetchCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default CartContext;

