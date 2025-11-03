"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Hero() {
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
    <section className="relative min-h-screen w-full overflow-visible bg-[#6D371B]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bgimage/bg.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Navbar */}
      <header className="relative z-50">
        <div className="relative z-10 max-w-11/12 mx-auto px-6 lg:px-8">
          <div className="flex items-center h-24 lg:h-28">
            {/* Logo and Brand */}
            <div className="flex items-center flex-shrink-0 mr-12 lg:mr-16">
              {/* Logo with proper sizing */}
              <div className="w-[220px] h-[80px] lg:w-[280px] lg:h-[100px] flex items-center justify-start">
                <Image
                  src="/logo/logo.svg"
                  alt="Centre for Cosmetic & Reconstructive Surgery Logo"
                  width={280}
                  height={160}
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
              className="lg:hidden p-3 rounded-md text-white hover:bg-white/20 transition-colors ml-auto"
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden border-t border-white/20 bg-[#6D371B]/95 backdrop-blur-sm">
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

      {/* Hero Content */}
      <div className="relative z-10 flex items-center" style={{ minHeight: 'calc(100vh - 7rem)' }}>
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-20 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8 lg:pr-8">
              {/* Sparkle Icon */}
              <div className="flex items-start">
                <div className="relative w-10 h-10 md:w-12 md:h-12">
                  <Image
                    src="/svg/sparkle.svg"
                    alt=""
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Main Heading */}
              <h1 className="text-white font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight font-normal">
                Trust the hands of experience
              </h1>

              {/* Description */}
              <p className="text-white/90 text-base md:text-lg leading-relaxed max-w-xl">
                Where excellence blends with experience, we undertake all sorts
                of cosmetic surgeries to make a better you. While meeting with
                national care standards for positive results and patient
                satisfaction.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-medium text-sm md:text-base tracking-wide hover:bg-white/30 transition-all duration-300 border border-white/30">
                  BOOK APPOINTMENT
                </button>
                <button className="px-8 py-4 bg-transparent text-white font-medium text-sm md:text-base tracking-wide border-2 border-blue-400 hover:bg-blue-400/10 transition-all duration-300">
                  MEET DOCTOR
                </button>
              </div>

              {/* Carousel Dots - Positioned to align with button center */}
              <div className="flex gap-2 pt-6 justify-center sm:justify-start sm:pl-52 mb-8">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <div className="w-2 h-2 rounded-full bg-white/40"></div>
                <div className="w-2 h-2 rounded-full bg-white/40"></div>
              </div>
            </div>

            {/* Right Side - Woman Image in Circle - Hidden on mobile */}
            <div className="hidden md:relative md:flex md:h-[650px] lg:h-[700px] items-center justify-center lg:justify-end overflow-hidden lg:overflow-visible">
              {/* Circular background */}
              <div className="absolute md:right-[10%] lg:right-0 left-[-15%] lg:left-[-15%] top-[65%] lg:top-2/3 -translate-y-1/2 w-[520px] h-[520px] lg:w-[800px] lg:h-[800px] z-[1]">
                <Image
                  src="/heroSection/circle.png"
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

              {/* Woman Image - appears behind brush stroke at bottom */}
              <div className="absolute md:right-[5%] lg:right-0 top-1/2 -translate-y-1/2 w-[540px] h-[730px] lg:w-[920px] lg:h-[1220px] z-[2]">
                <Image
                  src="/heroSection/img.png"
                  alt="Trust the hands of experience"
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brush stroke effect at bottom - overlaps woman image - Full width */}
      {/* <div className="absolute overflow-visibal bg-[#6D371B] bottom-19 left-0 right-0 w-full h-[100px] sm:h-[250px] md:h-[300px] lg:h-[350px] xl:h-[200px] pointer-events-none z-10">
        <Image
          src="/bgimage/bg1-cut.png"
          alt=""
          fill
          className="object-fill w-full h-full"
          priority
        />
      </div> */}
    </section>
  );
}
