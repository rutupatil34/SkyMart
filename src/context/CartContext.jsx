import { createContext, useContext, useEffect, useState } from "react";

import { toast } from "react-toastify";
import { Auth } from "./AuthContext";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Get currently logged-in user
  const { loggedInUsers } = useContext(Auth);

  const [cartItems, setCartItems] = useState([]);

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart when user changes
  useEffect(() => {
    if (!loggedInUsers?.email) {
      setCartItems([]);
      return;
    }

    const cartKey = `cartItems-${loggedInUsers.email}`;

    const savedCart = JSON.parse(localStorage.getItem(cartKey)) || [];

    setCartItems(savedCart);
  }, [loggedInUsers]);

  // Save cart for current user
  useEffect(() => {
    if (!loggedInUsers?.email) return;

    const cartKey = `cartItems-${loggedInUsers.email}`;

    localStorage.setItem(cartKey, JSON.stringify(cartItems));
  }, [cartItems, loggedInUsers]);

  const addToCart = (product) => {
    setCartItems((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);

      if (existingProduct) {
        toast.success("Quantity updated");

        return prevCart.map((item) => {
          return item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item;
        });
      } else {
        toast.success("Product added to cart");
      }

      return [
        ...prevCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  const increment = (id) => {
    setCartItems((prev) => {
      return prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      );
    });
  };

  const decrement = (id) => {
    setCartItems((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        setCartItems,
        addToCart,
        increment,
        decrement,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
