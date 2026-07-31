import { useContext, useState } from "react";
import CategoryCard from "./CategoryCard";
import axios from "axios";
import { Auth } from "../context/AuthContext";
import { StoreContext } from "../context/StoreContext";
import { useNavigate } from "react-router";

const categories = [
  {
    id: 1,
    title: "Electronics",
    value: "electronics",
    items: 6,
  },
  {
    id: 2,
    title: "Jewellery",
    value: "jewelery",
    items: 4,
  },
  {
    id: 3,
    title: "Mens clothing",
    value: "men's clothing",
    items: 4,
  },
  {
    id: 4,
    title: "Womens clothing",
    value: "women's clothing",
    items: 6,
  },
];

const Categories = () => {
  let navigate = useNavigate();
  const { setCategory, setSearch, setSort } = useContext(StoreContext);

  return (
    <section className="mx-auto mt-20 max-w-7xl px-6">
      {/* Heading */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-bold text-white">Shop by Category</h2>

          <p className="mt-2 text-gray-400">Browse our collections</p>
        </div>

        <button
          onClick={() => {
            setCategory("all");
            setSearch("");
            setSort("featured");
            navigate("/home/shop");
          }}
          className="rounded-xl border border-white/10 px-6 py-3 text-white transition hover:border-lime-400 hover:text-lime-400"
        >
          View All
        </button>
      </div>

      {/* Cards */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((item) => (
          <CategoryCard
            key={item.id}
            category={item}
            setCategory={setCategory}
          />
        ))}
      </div>
    </section>
  );
};

export default Categories;
