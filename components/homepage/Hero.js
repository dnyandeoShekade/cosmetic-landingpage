"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <div className="h-screen bg-gradient-to-br from-[#8B8378] via-[#B5A590] to-[#C9B5A0] relative overflow-hidden flex items-center">
      <div className="absolute bottom-0 left-0 right-0 h-24 lg:h-32">
        <svg
          className="w-full h-full"
          viewBox="0 0 1920 200"
          preserveAspectRatio="none"
        >
          <path
            d="M0,100 Q480,0 960,80 T1920,100 L1920,200 L0,200 Z"
            fill="#6B5D4F"
            opacity="0.8"
          />
        </svg>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 lg:h-20">
        <svg
          className="w-full h-full"
          viewBox="0 0 1920 150"
          preserveAspectRatio="none"
        >
          <path
            d="M0,80 Q480,20 960,60 T1920,80 L1920,150 L0,150 Z"
            fill="#5A4D3F"
            opacity="0.9"
          />
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-white space-y-4 lg:space-y-6">
            <div className="flex items-start gap-3">
              <Sparkles
                className="w-6 h-6 lg:w-8 lg:h-8 text-white mt-1"
                fill="white"
              />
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
              <button className="px-6 lg:px-8 py-3 lg:py-4 bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 hover:bg-white/30 transition-all duration-300 uppercase tracking-wider font-medium text-sm lg:text-base">
                Book Appointment
              </button>
              <button className="px-6 lg:px-8 py-3 lg:py-4 bg-transparent text-blue-400 border-2 border-blue-400 hover:bg-blue-400/10 transition-all duration-300 uppercase tracking-wider font-medium text-sm lg:text-base">
                Meet Doctor
              </button>
            </div>

            <div className="flex gap-3 pt-4 lg:pt-6">
              <button className="w-3 h-3 rounded-full bg-white"></button>
              <button className="w-3 h-3 rounded-full bg-white/40 hover:bg-white/60 transition-all"></button>
              <button className="w-3 h-3 rounded-full bg-white/40 hover:bg-white/60 transition-all"></button>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[700px] h-[700px] z-10">
              <Image
                src="/heroSection/circle.png"
                alt="Background Circle"
                width={700}
                height={700}
                className="w-full h-full object-contain opacity-80"
                priority
              />
            </div>

            <div className="relative z-20">
              <Image
                src="/heroSection/img.png"
                alt="Beauty model"
                width={700}
                height={900}
                className="w-[700px] h-[900px] ml-auto rounded-full object-cover object-[center_50%]"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
