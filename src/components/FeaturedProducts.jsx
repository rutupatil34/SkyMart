import { useContext } from "react";
import ProductCard from "./ProductCard";
import { StoreContext } from "../context/StoreContext";

const FeaturedProducts = () => {
  const { filteredProducts, loading } = useContext(StoreContext);

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-6 py-20">
        <p className="mt-4 text-gray-400">Loading products...</p>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      {/* Products */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
