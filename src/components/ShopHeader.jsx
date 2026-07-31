import { useContext } from "react";
import { FaSearch } from "react-icons/fa";
import { StoreContext } from "../context/StoreContext";

const ShopHeader = ({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
}) => {
  const { products, categories } = useContext(StoreContext);

  return (
    <div className="mx-auto max-w-7xl px-6 pt-12">
      <h1 className="text-4xl font-bold text-white sm:text-5xl">
        All Products
      </h1>
      <p className="mt-3 text-gray-400">{products.length} products found</p>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-white p-4 sm:flex-row sm:items-center">
        {/* Search */}
        <div className="flex flex-1 items-center gap-3 rounded-xl bg-[#181818] px-4 py-3">
          <FaSearch className="text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-transparent text-white placeholder-gray-500 outline-none"
          />
        </div>

        {/* Category dropdown */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#181818] px-4 py-3 text-white outline-none"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Sort dropdown */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-xl border border-white/10 bg-[#181818] px-4 py-3 text-white outline-none"
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default ShopHeader;
