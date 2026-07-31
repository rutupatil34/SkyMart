import React from "react";
import {
  FaLaptop,
  FaTshirt,
  FaCouch,
  FaHome,
  FaFutbol,
  FaGem,
  FaBox,
} from "react-icons/fa";
import { useNavigate } from "react-router";

// Pick an icon based on the category title. Falls back to a generic box.
const iconMap = {
  electronics: FaLaptop,
  jewelery: FaGem,
  "men's clothing": FaTshirt,
  "women's clothing": FaTshirt,
};

const CategoryCard = ({ category, setCategory }) => {
  const navigate = useNavigate();

  const key = category.value;
  const Icon = iconMap[key] || FaBox;

  const handleCategoryClick = () => {
    setCategory(category.value);
    navigate("/home/shop");
  };

  return (
    <div
      onClick={handleCategoryClick}
      className="cursor-pointer flex flex-col items-center justify-center rounded-3xl bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
    >
      <Icon className="mb-4 text-4xl text-sky-500" />

      <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>

      <p className="mt-1 text-sm text-gray-400">{category.items} items</p>
    </div>
  );
};

export default CategoryCard;
