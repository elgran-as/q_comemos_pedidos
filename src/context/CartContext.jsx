import { useEffect, useRef, useState } from "react";
import { CartContext } from "./cart-context";
import { useAuth } from "./useAuth";

const PREVIOUS_CART_STORAGE_KEYS = ["q-comemos-cart", "miga-fuego-cart"];

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState([]);
  const previousUid = useRef(user?.uid ?? null);

  useEffect(() => {
    try {
      PREVIOUS_CART_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    } catch (error) {
      console.error("No se pudo borrar el carrito guardado anteriormente.", error);
    }
  }, []);

  useEffect(() => {
    const currentUid = user?.uid ?? null;

    if (previousUid.current !== null && previousUid.current !== currentUid) {
      setCart([]);
    }

    previousUid.current = currentUid;
  }, [user?.uid]);

  const addToCart = (product, quantity) => {
    if (
      !product ||
      (typeof product.id !== "string" && !Number.isInteger(product.id)) ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return;
    }

    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...currentCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    if (!Number.isInteger(quantity)) {
      return;
    }

    if (quantity < 1) {
      removeFromCart(id);
      return;
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };
  const getTotalQuantity = () =>
    cart.reduce((total, item) => total + item.quantity, 0);
  const getTotalPrice = () =>
    cart.reduce((total, item) => total + item.precio * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalQuantity,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
