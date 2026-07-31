import { useContext } from "react";
import {
  FaShoppingBag,
  FaTimes,
  FaMinus,
  FaPlus,
  FaTrash,
  FaArrowRight,
} from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

const CartDrawer = () => {
  const {
    cartItems,
    increment,
    decrement,
    removeFromCart,
    clearCart,
    cartTotal,
    cartCount,
    isCartOpen,
    setIsCartOpen,
  } = useContext(CartContext);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    toast.success("Order placed successfully!");
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-[#0d0d0d] text-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <FaShoppingBag className="text-lime-400" />
            <h2 className="text-lg font-semibold">Cart</h2>
            <span className="rounded-full bg-lime-400/20 px-3 py-1 text-xs font-medium text-lime-400">
              {cartCount} items
            </span>
          </div>
          <button onClick={() => setIsCartOpen(false)}>
            <FaTimes className="text-xl text-gray-400 hover:text-white" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <p className="mt-10 text-center text-gray-500">
              Your cart is empty
            </p>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="mb-4 flex items-start gap-4 rounded-2xl border border-white/10 p-4"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-16 w-16 rounded-xl bg-white object-contain p-1"
                />
                <div className="flex-1">
                  <h3 className="text-sm font-medium">{item.title}</h3>
                  <p className="mt-1 font-semibold text-lime-400">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-500">
                    ${item.price.toFixed(2)} each
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => decrement(item.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#181818] hover:bg-[#222]"
                    >
                      <FaMinus className="text-xs" />
                    </button>
                    <span className="w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => increment(item.id)}
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#181818] hover:bg-[#222]"
                    >
                      <FaPlus className="text-xs" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-400"
                >
                  <FaTrash />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-white/10 px-6 py-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-gray-400">Total</span>
              <span className="text-2xl font-bold">
                ${cartTotal.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => handleCheckout()}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-lime-400 py-4 font-semibold text-black transition hover:bg-lime-300"
            >
              Checkout
              <FaArrowRight />
            </button>

            <button
              onClick={clearCart}
              className="mt-3 w-full text-center text-sm text-gray-500 hover:text-gray-300"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
