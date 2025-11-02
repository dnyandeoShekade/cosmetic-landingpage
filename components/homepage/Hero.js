"use client";

import Image from "next/image";
import { Star } from "lucide-react";

export default function Hero() {
  return (
    <div className="h-screen bg-gradient-to-br from-[#9C9789] to-[#ECDFC9] relative overflow-visible flex items-center">
      {/* Bottom decorative moved to next section to avoid repetition */}

      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          {/* Left side - Content (45% width) */}
          <div className="text-white space-y-4 lg:space-y-6 lg:w-[45%] lg:flex-shrink-0">
            {/* Star icon and label */}
            <div className="flex items-center gap-3">
              <Star
                className="w-8 h-8 text-white"
                fill="white"
              />
              <span className="text-xs lg:text-sm tracking-[0.2em] text-white/90 uppercase">
                RECONSTRUCTIVE SURGERY
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-serif leading-tight">
              Trust the hands of experience
            </h1>

            <p className="text-base lg:text-lg text-white/90 max-w-xl leading-relaxed">
              Where excellence blends with experience, we undertake all sorts of
              cosmetic surgeries to make a better you. While meeting with
              national care standards for positive results and patient
              satisfaction.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 lg:gap-4 pt-2">
              <button className="px-8 lg:px-10 py-3 lg:py-4 bg-[#C4B5A8] hover:bg-[#B5A699] text-white transition-all duration-300 uppercase tracking-wider font-medium text-sm lg:text-base">
                Book Appointment
              </button>
              <button className="px-8 lg:px-10 py-3 lg:py-4 bg-transparent text-[#4A90E2] border border-[#4A90E2] hover:bg-[#4A90E2]/10 transition-all duration-300 uppercase tracking-wider font-medium text-sm lg:text-base rounded-none">
                Meet Doctor
              </button>
            </div>

            {/* Pagination dots */}
           <div className="flex gap-2 pt-4 lg:pt-6 justify-center sm:justify-start">
  <button className="w-2.5 h-2.5 rounded-full bg-white"></button>
  <button className="w-2.5 h-2.5 rounded-full bg-white/50 hover:bg-white/70 transition-all"></button>
  <button className="w-2.5 h-2.5 rounded-full bg-white/50 hover:bg-white/70 transition-all"></button>
</div>

          </div>

          {/* Right side - Image (55% width - bigger than left) */}
          <div className="relative flex items-center justify-center lg:justify-end lg:w-[55%] lg:flex-shrink-0 h-full">
            {/* Decorative circle image */}
            <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[700px] h-[700px] z-[1]">
              <Image
                src="/heroSection/circle.png"
                alt="Background Circle"
                width={700}
                height={700}
                className="w-full h-full object-contain opacity-80"
                priority
              />
            </div>
            
            {/* Girl image - overlaps circular background and dips slightly into the next section */}
            <div className="relative z-[4] w-full bottom-13 right-7">
              <Image
                src="/heroSection/img.png"
                alt="Beauty model"
                width={1100}
                height={1250}
                className="w-[760px] h-[900px] lg:w-[1050px] lg:h-[1200px] object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
