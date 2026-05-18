import React from "react";
import { FaDonate, FaUtensils, FaStore, FaPrayingHands } from "react-icons/fa";

const services = [
  {
    name: "Online Donation",
    icon: <FaDonate />,
    description: "Offer donations securely from anywhere to support temple activities.",
  },
  {
    name: "Bhojnalay",
    icon: <FaUtensils />,
    description: "Enjoy pure and hygienic meals served with devotion to all devotees.",
  },
  {
    name: "Spiritual Store",
    icon: <FaStore />,
    description: "Purchase पूजा items, prasad, and spiritual essentials in one place.",
  },
  {
    name: "Daily Darshan",
    icon: <FaPrayingHands />,
    description: "Experience live or in-person darshan of the deity every day.",
  },
];

export default function Services() {
  return (
    <div className="px-6 text-center">
      <h2 className="text-3xl font-semibold mb-8 text-orange-600">
        Our Services
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
  {services.map((item, i) => (
    <div
      key={i}
      className="p-6 rounded-lg hover:bg-[#f8f5f0] transition hover:-translate-y-2 shadow-lg hover:shadow-lg text-center"
    >
      {/* ICON */}
      <div className="text-4xl text-orange-500 mb-4 flex justify-center transition hover:scale-110">
        {item.icon}
      </div>

      {/* TEXT */}
      <h3 className="text-lg font-semibold text-orange-700 mb-2">
        {item.name}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-sm text-gray-600">
        {item.description}
      </p>
    </div>
  ))}
</div>
    </div>
  );
}