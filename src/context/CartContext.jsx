import React, { createContext, useContext, useState, useEffect } from 'react';
import { ShoppingCart } from 'lucide-react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    setTotalCount(count);
  }, [cart]);

  const addToCart = (product, quantity) => {
    setCart(prev => {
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

    setNotification(`${product.name} добавлен в корзину!`);
    setTimeout(() => setNotification(null), 3000);
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalCount }}>
      {children}
      {notification && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] animate-slide-up">
          <div className="bg-secondary text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/10 backdrop-blur-md">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <ShoppingCart size={16} />
            </div>
            <span className="font-bold text-sm">{notification}</span>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
