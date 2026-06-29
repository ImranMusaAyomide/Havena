"use client";

import { useState } from "react";
import Image from "next/image";
import { MdLocationOn, MdMenu, MdClose } from "react-icons/md";

const navLinks = ["Buy", "Rent", "Short-let"];

export default function Header() {
  const [active, setActive] = useState("Buy");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-gray-100 bg-white px-4 md:px-6 py-3">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <Image
          src="/haven.svg"
          alt="Havena Logo"
          width={110}
          height={36}
          priority
        />

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => setActive(link)}
                className={`text-sm font-medium transition-colors ${
                  active === link
                    ? "border-b-2 border-[#1A6B3C] pb-0.5 text-[#1A6B3C]"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {link}
              </button>
            ))}
          </nav>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            Find Agent
          </button>

          <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            <MdLocationOn size={16} color="#1A6B3C" />
            Your Location
          </button>

          <button className="rounded-full bg-[#1A6B3C] px-5 py-2 text-sm font-semibold text-white hover:bg-[#155c32] transition-colors">
            Register/Login
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <MdClose size={28} /> : <MdMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4 border-t border-gray-100 pt-4">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => {
                  setActive(link);
                  setMenuOpen(false);
                }}
                className={`text-left text-sm font-medium ${
                  active === link
                    ? "text-[#1A6B3C]"
                    : "text-gray-600"
                }`}
              >
                {link}
              </button>
            ))}

            <button className="text-left text-sm font-medium text-gray-600">
              Find Agent
            </button>

            <button className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <MdLocationOn size={18} color="#1A6B3C" />
              Your Location
            </button>

            <button className="mt-2 rounded-full bg-[#1A6B3C] px-5 py-3 text-sm font-semibold text-white">
              Register/Login
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}