import React, { useState } from "react";
import Hero from "./Hero";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      {/* Navbar */}
      <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-4 flex justify-between items-center relative">
        {/* Logo */}
        <h1 className="text-2xl font-bold">Saasly</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li className="hover:text-gray-200 cursor-pointer border-b-2 border-transparent hover:border-white">
            Home
          </li>
          <li className="hover:text-gray-200 cursor-pointer border-b-2 border-transparent hover:border-white">
            About
          </li>
          <li className="hover:text-gray-200 cursor-pointer border-b-2 border-transparent hover:border-white">
            Pricing
          </li>
          <li className="hover:text-gray-200 cursor-pointer border-b-2 border-transparent hover:border-white">
            Blog
          </li>
          <li className="hover:text-gray-200 cursor-pointer border-b-2 border-transparent hover:border-white">
            Jobs
          </li>
          <li className="flex items-center gap-1 hover:text-gray-200 cursor-pointer border-b-2 border-transparent hover:border-white">
            Pages <span className="text-xs">&#9662;</span>
          </li>
        </ul>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="hover:text-gray-200">Sign in</button>
          <button className="border border-white px-4 py-1 rounded-full hover:bg-white hover:text-blue-600 transition">
            Sign Up
          </button>
        </div>

        {/* Hamburger Icon (Mobile) */}
        <div
          className="md:hidden text-3xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✖" : "☰"}
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-16 left-0 w-full bg-gradient-to-r from-blue-700 to-purple-700 text-white flex flex-col items-center space-y-4 py-6 md:hidden transition-all duration-300 z-50">
            <ul className="flex flex-col items-center gap-4 text-sm font-medium">
              <li className="hover:text-gray-200 cursor-pointer">Home</li>
              <li className="hover:text-gray-200 cursor-pointer">About</li>
              <li className="hover:text-gray-200 cursor-pointer">Pricing</li>
              <li className="hover:text-gray-200 cursor-pointer">Blog</li>
              <li className="hover:text-gray-200 cursor-pointer">Jobs</li>
              <li className="hover:text-gray-200 cursor-pointer">Pages</li>
            </ul>
            <div className="flex flex-col items-center gap-3 mt-4">
              <button className="hover:text-gray-200">Sign in</button>
              <button className="border border-white px-4 py-1 rounded-full hover:bg-white hover:text-blue-600 transition">
                Sign Up
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <Hero />
    </div>
  );
};

export default Navbar;
