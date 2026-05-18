import React from "react";
import { FaGopuram, FaTree, FaFilm, FaChild } from "react-icons/fa";

const modules = [
  {
    title: "Hanuman Statue",
    desc: "A grand spiritual landmark dedicated to Lord Hanuman",
    icon: <FaGopuram />,
  },
  {
    title: "Amusement Park",
    desc: "Fun-filled rides and entertainment for all age groups",
    icon: <FaTree />,
  },
  {
    title: "7D Theatre",
    desc: "Immersive cinematic experience with advanced effects",
    icon: <FaFilm />,
  },
  {
    title: "Kids Play Zone",
    desc: "Safe and joyful play area designed for children",
    icon: <FaChild />,
  },
];

export default function Modules() {
  return (
    <div className="py-2 px-6 text-center">
      <h2 className="text-3xl font-semibold mb-8 text-orange-600">
        Upcoming Projects
      </h2>

      <div className="grid md:grid-cols-4 gap-6">
        {modules.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition hover:-translate-y-2"
          >
            {/* ICON */}
            <div className="text-4xl text-orange-500 mb-4 flex justify-center">
              {item.icon}
            </div>

            <h3 className="text-xl font-semibold text-orange-600">
              {item.title}
            </h3>

            <p className="mt-2 text-gray-600">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}