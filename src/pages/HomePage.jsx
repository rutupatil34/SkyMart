import React from "react";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Categories from "../components/Categories";
import CategoryCard from "../components/CategoryCard";
import Footer from "../components/Footer";
import FeaturedPanels from "../components/FeaturedPanels";

const HomePage = () => {
  return (
    <div>
      <Hero />
      <Stats />
      <Categories />
      <FeaturedPanels />
      <Footer />
    </div>
  );
};

export default HomePage;
