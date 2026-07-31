import { useContext, useMemo } from "react";
import { Link } from "react-router";
import { FaStar, FaBolt, FaShoppingBag, FaArrowRight } from "react-icons/fa";
import { StoreContext } from "../context/StoreContext";
import { CartContext } from "../context/CartContext";

const shuffle = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const ProductPanel = ({ icon: Icon, iconColor, title, products }) => {
  const { setCategory, setSearch, setSort } = useContext(StoreContext);
  const { addToCart } = useContext(CartContext);
  return (
    <div className="rounded-3xl bg-gray-100 p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className={iconColor} />
          <h3 className="font-bold text-gray-900">{title}</h3>
        </div>
        <Link
          to="/home/shop"
          onClick={() => {
            setCategory("all");
            setSearch("");
            setSort("featured");
          }}
          className="flex items-center gap-1 text-sm font-medium text-lime-600 hover:text-lime-700"
        >
          See all <FaArrowRight className="text-xs" />
        </Link>
      </div>

      <div className="mt-2 divide-y divide-gray-300">
        {products.map((product) => (
          <div key={product.id} className="flex items-center gap-4 py-4">
            <img
              src={product.image}
              alt={product.title}
              className="h-12 w-12 rounded-lg bg-gray-50 object-contain"
            />
            <span className="flex-1 font-semibold text-lime-600">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={() => addToCart(product)}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-50 text-lime-600 transition hover:bg-lime-100 cursor-pointer"
            >
              <FaShoppingBag className="text-sm" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const FeaturedPanels = () => {
  const { products } = useContext(StoreContext);

  const topRated = useMemo(() => shuffle(products).slice(0, 5), [products]);
  const newArrivals = useMemo(() => shuffle(products).slice(0, 5), [products]);

  if (!products.length) return null;

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 sm:grid-cols-2">
      <ProductPanel
        icon={FaStar}
        iconColor="text-yellow-400"
        title="Top Rated"
        products={topRated}
      />
      <ProductPanel
        icon={FaBolt}
        iconColor="text-lime-400"
        title="New Arrivals"
        products={newArrivals}
      />
    </div>
  );
};

export default FeaturedPanels;
