import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("greenleaf_cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("greenleaf_cart", JSON.stringify(cart));
  }, [cart]);

  // Добавить товар в корзину
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  // Изменить количество (+1 / -1)
  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  // Очистить корзину
  const clearCart = () => setCart([]);

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalRetail = cart.reduce(
    (sum, item) => sum + item.retailPrice * item.qty,
    0,
  );
  const totalPartner = cart.reduce(
    (sum, item) => sum + item.partnerPrice * item.qty,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQty,
        clearCart,
        totalCount,
        totalRetail,
        totalPartner,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
