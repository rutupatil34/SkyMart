import { NavLink, useNavigate } from "react-router";
import { FaBolt, FaShoppingCart } from "react-icons/fa";
import { FiLogOut } from "react-icons/fi";
import CartDrawer from "./CartDrawer";
import { CartContext } from "../context/CartContext";
import { useContext } from "react";
import { toast } from "react-toastify";
import { Auth } from "../context/AuthContext";
import { StoreContext } from "../context/StoreContext";

const Navbar = () => {
  const { setCategory, setSearch, setSort } = useContext(StoreContext);
  const { cartCount, setIsCartOpen } = useContext(CartContext);
  const { loggedInUsers, setLoggedInUsers } = useContext(Auth);

  const navigate = useNavigate();

  const logOut = () => {
    toast.warn("user Logged Out");
    localStorage.removeItem("loggedInUser");
    setLoggedInUsers(null);
    navigate("/");
  };
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0d0d0d]/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime-400">
            <FaBolt className="text-black text-lg" />
          </div>

          <h1 className="text-3xl font-bold">
            <span className="text-white">Sky</span>
            <span className="text-lime-400">Mart</span>
          </h1>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              isActive
                ? "text-lime-400 font-semibold"
                : "text-gray-400 hover:text-white transition"
            }
            end
          >
            Home
          </NavLink>

          <NavLink
            to="/home/shop"
            onClick={() => {
              setCategory("all");
              setSearch("");
              setSort("featured");
            }}
            className={({ isActive }) =>
              isActive
                ? "text-lime-400 font-semibold"
                : "text-gray-400 hover:text-white transition"
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/home/about"
            className={({ isActive }) =>
              isActive
                ? "text-lime-400 font-semibold"
                : "text-gray-400 hover:text-white transition"
            }
          >
            About
          </NavLink>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          {/* User */}
          <button className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#181818] px-3 py-2 hover:border-lime-400 transition">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime-400 text-black font-bold">
              {loggedInUsers?.name?.charAt(0).toUpperCase()}
            </div>

            <span className="hidden sm:block text-white">
              {loggedInUsers?.name}
            </span>
          </button>

          {/* Cart */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative rounded-xl border border-white/10 p-3 transition hover:border-lime-400"
          >
            <FaShoppingCart className="text-xl text-white" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-lime-400 text-xs text-black">
                {cartCount}
              </span>
            )}
          </button>

          {/* Logout */}
          <button
            onClick={logOut}
            className="rounded-xl border border-white/10 p-3 hover:border-red-500 transition"
          >
            <FiLogOut className="text-xl text-white" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
