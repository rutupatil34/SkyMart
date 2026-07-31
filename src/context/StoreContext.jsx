import { createContext, useEffect, useState } from "react";
import axiosInstance from "../config/axiosInstance";

export const StoreContext = createContext();

const StoreProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  const getProducts = async () => {
    try {
      const { data } = await axiosInstance.get("/products");
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  const getCategories = async () => {
    try {
      const { data } = await axiosInstance.get("/products/categories");
      setCategories(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([getProducts(), getCategories()]);
      setLoading(false);
    };

    fetchData();
  }, []);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        category === "all" || product.category === category;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === "price-low") {
        return a.price - b.price;
      }
      if (sort === "price-high") {
        return b.price - a.price;
      }
      return 0;
    });

  return (
    <StoreContext.Provider
      value={{
        products,
        filteredProducts,
        categories,
        loading,
        search,
        setSearch,
        category,
        setCategory,
        sort,
        setSort,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export default StoreProvider;
