import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router";
import { StoreContext } from "../context/StoreContext";
import { useContext } from "react";

const Hero = () => {
  const { setCategory, setSearch, setSort } = useContext(StoreContext);
  let navigate = useNavigate();

  return (
    <section className="max-w-7xl mx-auto mt-12 px-6">
      <div className="relative overflow-hidden rounded-4xl border border-white bg-[#111111] px-10 py-16">
        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        ></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
          {/* Left Side */}
          <div>
            <p className="mb-6 text-sm font-semibold uppercase tracking-[4px] text-lime-400">
              GOOD MORNING 👋
            </p>

            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="text-white">Welcome back,</span>
              <br />
              <span className="text-lime-400">hello!</span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-400">
              Discover today's picks — hand-curated products across electronics,
              fashion, and more.
            </p>

            <div className="mt-10 flex flex-wrap gap-5">
              <button
                onClick={() => {
                  setCategory("all");
                  setSearch("");
                  setSort("featured");
                  navigate("/home/shop");
                }}
                className="flex items-center gap-3 rounded-2xl bg-lime-400 px-8 py-4 font-semibold text-black transition duration-300 hover:scale-105"
              >
                Shop Now
                <FaArrowRight />
              </button>

              <button
                onClick={() => {
                  setCategory("all");
                  setSearch("");
                  setSort("featured");
                  navigate("/home/shop");
                }}
                className="rounded-2xl border border-white/20 px-8 py-4 text-white transition duration-300 hover:border-lime-400 hover:text-lime-400"
              >
                View All Products
              </button>
            </div>
          </div>

          {/* Right Side Cards */}
          <div className="flex flex-col items-end gap-6">
            <div className="w-56 rounded-3xl border border-lime-400/30 bg-lime-400/10 p-8 text-center">
              <h2 className="text-5xl font-bold text-lime-400">20+</h2>
              <p className="mt-2 text-gray-300">Products Available</p>
            </div>

            <div className="w-56 rounded-3xl border border-white/20 bg-[#181818] p-8 text-center">
              <h2 className="text-4xl font-bold text-white">Free</h2>

              <p className="mt-2 text-gray-300">Delivery on ₹999+</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
