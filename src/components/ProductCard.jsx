import { useContext } from "react";
import { FaStar } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="group overflow-hidden rounded-3xl border border-white/10 bg-[#111111] transition-all duration-300 hover:-translate-y-2 hover:border-lime-400/30">
      {/* Image */}
      <div className="flex h-64 items-center justify-center overflow-hidden bg-white p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain transition duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-sm capitalize text-lime-400">{product.category}</p>

        <h3 className="mt-2 line-clamp-2 h-14 text-lg font-semibold text-white">
          {product.title}
        </h3>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-2xl font-bold text-lime-400">
            ${product.price}
          </span>

          <div className="flex items-center gap-1 text-yellow-400">
            <FaStar />
            <span className="text-white">{product.rating.rate}</span>
          </div>
        </div>

        <button
          onClick={() => addToCart(product)}
          className="mt-6 w-full rounded-2xl bg-lime-400 py-3 font-semibold text-black transition duration-300 hover:bg-lime-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
