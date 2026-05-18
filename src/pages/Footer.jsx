import React from "react";
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="text-gray-800 py-8 px-6 border-t">
       <div className="flex items-center justify-between px-8 py-4">

  {/* LEFT SIDE */}
  <div className="flex items-center gap-3">
    <img
      src="/logo.png"
      alt="Koradi Mata"
      className="h-24 w-20 rounded-full"
    />
    <h1 className="text-lg md:text-xl font-bold text-orange-700">
      श्री महालक्ष्मी जगदंबा
    </h1>
  </div>

  {/* RIGHT SIDE */}
  <div className="flex items-left gap-10">    
    <div className="text-orange-700 text-left">
      <h2 className="text-lg md:text-xl font-semibold">
        Shri Mahalaxmi Jagdamba Sansthan, Koradi, Nagpur - 440029
      </h2>
    </div>

    <div className="flex gap-4">
      <a className="bg-gray-200 text-gray-800 p-3 rounded-full hover:bg-orange-500 hover:text-white transition">
        <FaFacebookF />
      </a>

      <a className="bg-gray-200 text-gray-800 p-3 rounded-full hover:bg-orange-500 hover:text-white transition">
        <FaInstagram />
      </a>

      <a className="bg-gray-200 text-gray-800 p-3 rounded-full hover:bg-orange-500 hover:text-white transition">
        <FaYoutube />
      </a>

      <a className="bg-gray-200 text-gray-800 p-3 rounded-full hover:bg-orange-500 hover:text-white transition">
        <FaTwitter />
      </a>
    </div>

  </div>

</div>

      {/* Bottom Line */}
      <div className="text-center mt-6 text-sm text-gray-500">
        © 2026 Shri Mahalaxmi Jagdamba Sansthan. All Rights Reserved.
      </div>

    </footer>
  );
}