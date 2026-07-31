import { createRoot } from "react-dom/client";
import "./index.css";
import AppRoutes from "./routes/AppRoutes.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ToastContainer } from "react-toastify";
import StoreProvider from "./context/StoreContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import CartDrawer from "./components/CartDrawer.jsx";

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <StoreProvider>
      <CartProvider>
        <AppRoutes />
        <CartDrawer />
        <ToastContainer />
      </CartProvider>
    </StoreProvider>
  </AuthProvider>,
);
