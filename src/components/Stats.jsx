import { useContext } from "react";
import { FaShoppingCart, FaDollarSign, FaStar, FaBoxes } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

const Stats = () => {
  const { cartCount, cartTotal } = useContext(CartContext);

  const stats = [
    {
      id: 1,
      title: "Cart Items",
      value: cartCount,
      icon: <FaShoppingCart />,
      color: "text-lime-400",
      bg: "bg-lime-400/10",
      border: "border-lime-400/20",
    },
    {
      id: 2,
      title: "Cart Value",
      value: cartTotal,
      icon: <FaDollarSign />,
      color: "text-green-400",
      bg: "bg-green-500/10",
      border: "border-green-500/20",
    },
    {
      id: 3,
      title: "Top Products",
      value: "20",
      icon: <FaStar />,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
      border: "border-yellow-500/20",
    },
    {
      id: 4,
      title: "Categories",
      value: "4",
      icon: <FaBoxes />,
      color: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/20",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 mt-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.id}
            className={`rounded-3xl border ${item.border} bg-[#111111] p-6 transition duration-300 hover:-translate-y-1 hover:border-lime-400/40`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">{item.title}</p>

                <h2 className="mt-2 text-3xl font-bold text-white">
                  {item.value}
                </h2>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg} ${item.color} text-2xl`}
              >
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
