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
    <header className="relative z-[50]  ">
      {/* Background Image - Same as HeroNew */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bgimage/bg.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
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
                className={`relative text-white hover:text-white/80 font-medium text-base transition-all duration-300 whitespace-nowrap group ${
                  item.label === "Home" ? "after:w-full" : ""
                }`}
              >
                {item.label}
                {/* Underline effect */}
                <span className="absolute left-0 bottom-[-8px] h-[2px] bg-white transition-all duration-300 group-hover:w-full w-0"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop Contact Button */}
          <div className="hidden lg:block ml-12 lg:ml-16">
            <button className="rounded-none border border-white text-white hover:bg-white/10 px-6 py-2.5 text-base font-medium transition-all duration-300 tracking-wide">
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-3 rounded-md text-white hover:bg-white/20 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden border-t border-white/20 bg-[#6D371B]">
            <nav className="py-6 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block px-6 py-3 text-white hover:bg-white/20 hover:text-white/90 font-medium text-base transition-all duration-200 border-l-4 border-transparent hover:border-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-6 pt-4">
                <button className="w-full border-2 border-white text-white hover:bg-white/20 backdrop-blur-sm py-2.5 text-base font-medium transition-all duration-300 tracking-wide">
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
