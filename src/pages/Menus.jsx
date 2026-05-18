import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
       <div className="bg-amber-50 py-2 text-center text-amber-800 text-sm md:text-base border-b border-amber-600">
        <p className="font-bold">सर्वमङ्गलमङ्गल्ये शिवे सर्वार्थसाधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥</p>
      </div>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/logo.png"
            alt="Koradi Mata"
            className="h-24 w-20 rounded-full"
          />
          <h1 className="text-lg md:text-xl font-bold text-orange-800">
            श्री महालक्ष्मी जगदंबा
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-orange-800 font-medium">
          <li>
            <Link to="/" className="hover:text-orange-600">
              Home
            </Link>
          </li>
          <li>
            <Link to="/about-mandir" className="hover:text-orange-600">
              About Mandir
            </Link>
          </li>
          <li>
            <Link to="/darshan" className="hover:text-orange-600">
              Darshan
            </Link>
          </li>          
          <li>
            <Link to="/contact" className="hover:text-orange-600">
              Contact Us
            </Link>
          </li>
        </ul>
        {/* Mobile Icon */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4 text-center">
          <p className="cursor-pointer hover:text-orange-600">Home</p>
          <p className="cursor-pointer hover:text-orange-600">About</p>
          <p className="cursor-pointer hover:text-orange-600">Darshan</p>
          <p className="cursor-pointer hover:text-orange-600">Festivals</p>
          <p className="cursor-pointer hover:text-orange-600">Gallery</p>
          <p className="cursor-pointer hover:text-orange-600">Contact</p>
        </div>
      )}
    </nav>
  );
}
