import { Link } from "react-router";
import { FaBolt, FaShieldAlt, FaTag } from "react-icons/fa";

const features = [
  {
    icon: FaBolt,
    title: "Fast Delivery",
    desc: "Same-day on select items",
    color: "text-lime-400",
  },
  {
    icon: FaShieldAlt,
    title: "Secure Payments",
    desc: "100% encrypted checkout",
    color: "text-blue-400",
  },
  {
    icon: FaTag,
    title: "Best Prices",
    desc: "Price-match guarantee",
    color: "text-green-400",
  },
];

const Footer = () => {
  return (
    <footer className=" bg-[#0d0d0d]">
      <div className="mx-auto max-w-7xl px-6">
        {/* Feature strip */}
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-4 rounded-2xl border border-white/10 px-6 py-5"
            >
              <item.icon className={`text-2xl ${item.color}`} />
              <div>
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-10 border-t border-white/10 pt-8 text-center">
        <h2 className="text-2xl font-bold text-lime-400">SkyMart</h2>
        <p className="mt-2 pb-5 text-sm text-gray-500">
          © 2026 SkyMart • Built with React
        </p>
      </div>
    </footer>
  );
};

export default Footer;
