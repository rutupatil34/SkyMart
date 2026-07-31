import React, { useContext } from "react";
import { Link } from "react-router";
import {
  FaBolt,
  FaBox,
  FaUsers,
  FaStar,
  FaTruck,
  FaShieldAlt,
  FaHeart,
  FaArrowRight,
} from "react-icons/fa";
import { StoreContext } from "../context/StoreContext";

const stats = [
  { icon: FaBox, value: "20K+", label: "Products" },
  { icon: FaUsers, value: "50K+", label: "Happy Customers" },
  { icon: FaStar, value: "4.9", label: "Avg. Rating" },
  { icon: FaTruck, value: "99%", label: "On-time Delivery" },
];

const values = [
  {
    icon: FaShieldAlt,
    title: "Trust",
    desc: "Every product is verified for quality and authenticity before listing.",
  },
  {
    icon: FaTruck,
    title: "Speed",
    desc: "We obsess over delivery times so your orders arrive when promised.",
  },
  {
    icon: FaHeart,
    title: "Community",
    desc: "Built around real customer feedback, not just business metrics.",
  },
  {
    icon: FaStar,
    title: "Quality",
    desc: "We curate the best — no filler, no junk, just great products.",
  },
];

const team = [
  {
    initial: "A",
    color: "bg-lime-400 text-black",
    name: "Aryan Shah",
    role: "Founder & CEO",
  },
  {
    initial: "P",
    color: "bg-blue-500 text-white",
    name: "Priya Mehta",
    role: "Head of Product",
  },
  {
    initial: "R",
    color: "bg-purple-500 text-white",
    name: "Rohan Verma",
    role: "Lead Engineer",
  },
  {
    initial: "S",
    color: "bg-rose-500 text-white",
    name: "Sneha Kapoor",
    role: "Design Director",
  },
];

const AboutContent = () => {
  const { setCategory, setSearch, setSort } = useContext(StoreContext);

  return (
    <div className="bg-[#0d0d0d] px-6 py-20 text-white">
      <div className="mx-auto max-w-6xl">
        {/* Hero */}
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-400">
            <FaBolt className="text-2xl text-black" />
          </div>
          <h1 className="text-4xl font-bold sm:text-5xl">
            About <span className="text-lime-400">SkyMart</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-gray-400">
            SkyMart is a next-generation e-commerce platform built to make
            online shopping fast, fair, and enjoyable — for everyone.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 p-6 text-center"
            >
              <stat.icon className="mx-auto mb-3 text-2xl text-lime-400" />
              <h3 className="text-2xl font-bold">{stat.value}</h3>
              <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div className="mt-16 rounded-2xl border border-white/10 p-10">
          <h2 className="text-2xl font-bold">Our Story</h2>
          <div className="mt-4 space-y-4 leading-7 text-gray-400">
            <p>
              SkyMart started in 2022 as a small side project — two engineers
              tired of bloated, slow e-commerce experiences. We asked ourselves:
              what if shopping online was actually <em>enjoyable</em>?
            </p>
            <p>
              Three years later, SkyMart serves over 50,000 customers across the
              country. We stock electronics, fashion, jewelry, and everyday
              essentials — all at prices that don't require a second mortgage.
            </p>
            <p>
              We're still the same team at heart: obsessed with speed,
              transparency, and making you feel good about every purchase you
              make here.
            </p>
          </div>
        </div>

        {/* What We Stand For */}
        <h2 className="mt-20 text-center text-3xl font-bold">
          What We Stand For
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {values.map((val) => (
            <div
              key={val.title}
              className="flex gap-4 rounded-2xl border border-white/10 p-6"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lime-400/10">
                <val.icon className="text-lg text-lime-400" />
              </div>
              <div>
                <h3 className="font-semibold">{val.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Meet the Team */}
        <h2 className="mt-20 text-center text-3xl font-bold">Meet the Team</h2>
        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="rounded-2xl border border-white/10 p-6 text-center"
            >
              <div
                className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold ${member.color}`}
              >
                {member.initial}
              </div>
              <h3 className="font-semibold">{member.name}</h3>
              <p className="mt-1 text-sm text-gray-400">{member.role}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 rounded-2xl border border-lime-400/30 p-14 text-center">
          <h2 className="text-3xl font-bold">Ready to shop?</h2>
          <p className="mt-3 text-gray-400">
            Explore thousands of products at unbeatable prices.
          </p>
          <Link
            to="/home/shop"
            onClick={() => {
              setCategory("all");
              setSearch("");
              setSort("featured");
            }}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-lime-400 px-8 py-4 font-semibold text-black transition hover:bg-lime-300"
          >
            Browse Products
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AboutContent;
