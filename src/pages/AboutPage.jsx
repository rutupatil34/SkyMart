import React from "react";
import Footer from "../components/Footer";
import AboutContent from "../components/AboutContent";

const AboutPage = () => {
  return (
    <div>
      <AboutContent />

      <div className="mt-10 border-t border-white/10 pt-8 text-center">
        <h2 className="text-2xl font-bold text-lime-400">SkyMart</h2>
        <p className="mt-2 pb-5 text-sm text-gray-500">
          © 2025 SkyMart • Built with React
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
