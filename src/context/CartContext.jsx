import { createContext, useContext, useState, useEffect } from 'react';
import { useMenu } from './MenuContext';

const CartContext = createContext();

export function CartProvider({ children }) {
  const { menuItems } = useMenu();
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('bbs_cart');
    try {
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const currentItemsById = new Map(menuItems.map((item) => [item.id, item]));
    setCartItems((items) => items.flatMap((savedItem) => {
      const currentItem = currentItemsById.get(savedItem.id);
      return currentItem ? [{ ...currentItem, quantity: savedItem.quantity }] : [];
    }));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('bbs_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id, change) => {
    setCartItems(prev => prev.map(i => {
      if (i.id === id) {
        const newQuantity = Math.max(1, i.quantity + change);
        return { ...i, quantity: newQuantity };
      }
      return i;
    }));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      totalItems,
      isCartOpen,
      setIsCartOpen
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
