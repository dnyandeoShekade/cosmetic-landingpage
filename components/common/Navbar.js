"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Services", href: "#" },
    { label: "Testimonials", href: "#" },
    { label: "Gallery", href: "#" },
    { label: "Plan Your Surgery", href: "#" },
    { label: "Blogs", href: "#" },
  ];

  return (
    <header className="bg-gradient-to-r from-[#efe7dc] to-[#e8ddd0] shadow-lg border-b border-[#d4c4a8]/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center h-24 lg:h-28">
          {/* Logo and Brand */}
          <div className="flex items-center flex-shrink-0 mr-12 lg:mr-16">
            {/* Logo with proper sizing */}
            <div className="w-[220px] h-[80px] lg:w-[280px] lg:h-[100px] flex items-center justify-start">
              <Image
                src="/logo/logo.svg"
                alt="Centre for Cosmetic & Reconstructive Surgery Logo"
                width={280}
                height={100}
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10 flex-1 justify-center">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative text-[#6b5b4d] hover:text-[#4a3f36] font-medium text-base transition-all duration-300 whitespace-nowrap group"
              >
                {item.label}
                {/* Underline effect */}
                <span className="absolute left-0 bottom-[-8px] w-0 h-[2px] bg-gradient-to-r from-[#c8a882] to-[#b8986f] transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop Contact Button */}
          <div className="hidden lg:block ml-12 lg:ml-16">
            <button className="border border-[#6b5b4d] text-[#6b5b4d] hover:bg-[#6b5b4d] hover:text-white px-6 py-2.5 text-base font-medium transition-all duration-300 tracking-wide">
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-3 rounded-md text-[#6b5b4d] hover:bg-[#d4c4a8]/20 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-[#d4c4a8]/40 bg-gradient-to-b from-[#f5f0e8] to-[#ede3d6]">
            <nav className="py-6 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block px-6 py-3 text-[#6b5b4d] hover:bg-[#d4c4a8]/30 hover:text-[#4a3f36] font-medium text-base transition-all duration-200 border-l-4 border-transparent hover:border-[#c8a882]"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-6 pt-4">
                <button className="w-full border border-[#6b5b4d] text-[#6b5b4d] hover:bg-[#6b5b4d] hover:text-white py-2.5 text-base font-medium transition-all duration-300 tracking-wide">
                  Contact
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
