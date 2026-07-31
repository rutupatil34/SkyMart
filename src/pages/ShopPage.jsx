import { useContext } from "react";
import ShopHeader from "../components/ShopHeader";
import { StoreContext } from "../context/StoreContext";
import FeaturedProducts from "../components/FeaturedProducts";

const ShopPage = () => {
  const { search, setSearch, category, setCategory, sort, setSort } =
    useContext(StoreContext);

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <ShopHeader
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
      />
      {/* product grid goes here, filtered by search/category/sort */}

      <FeaturedProducts />

      <div className="mt-10 border-t border-white/10 pt-8 text-center">
        <h2 className="text-2xl font-bold text-lime-400">SkyMart</h2>
        <p className="mt-2 pb-5 text-sm text-gray-500">
          © 2025 SkyMart • Built with React
        </p>
      </div>
    </div>
  );
};

export default ShopPage;
