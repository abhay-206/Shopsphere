import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("Shopsphere-cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("Shopsphere-wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("Shopsphere-cart", JSON.stringify(newCart));
  };

  const addToCart = (product, quantity = 1, size = "", color = "") => {
    const existing = cart.find(
      (item) =>
        item.id === product.id &&
        item.size === size &&
        item.color === color
    );

    if (existing) {
      saveCart(
        cart.map((item) =>
          item.id === product.id &&
          item.size === size &&
          item.color === color
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        )
      );
    } else {
      saveCart([
        ...cart,
        {
          ...product,
          quantity,
          size,
          color,
          cartId: `${product.id}-${size}-${color}-${Date.now()}`,
        },
      ]);
    }
  };

  const removeFromCart = (cartId) => {
    saveCart(cart.filter((item) => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, quantity) => {
    if (quantity < 1) {
      removeFromCart(cartId);
      return;
    }

    saveCart(
      cart.map((item) =>
        item.cartId === cartId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    saveCart([]);
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some(
      (item) => item.id === product.id
    );

    const newWishlist = exists
      ? wishlist.filter((item) => item.id !== product.id)
      : [...wishlist, product];

    setWishlist(newWishlist);

    localStorage.setItem(
      "Shopsphere-wishlist",
      JSON.stringify(newWishlist)
    );
  };

  const isWishlisted = (id) =>
    wishlist.some((item) => item.id === id);

  const cartCount = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + item.quantity,
        0
      ),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + item.price * item.quantity,
        0
      ),
    [cart]
  );

  const shipping = subtotal >= 100 || subtotal === 0 ? 0 : 9.99;

  const total = subtotal + shipping;

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        subtotal,
        shipping,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      "useCart must be used inside CartProvider"
    );
  }

  return context;
}