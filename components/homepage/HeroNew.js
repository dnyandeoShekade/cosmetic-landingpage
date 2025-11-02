"use client";

import Image from "next/image";

export default function HeroNew() {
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

      {/* Background color overlay at bottom - hides woman image */}
      {/* <div className="absolute bottom-0 left-0 right-0 h-[150px] md:h-[200px] lg:h-[250px] bg-[#6D371B] z-[15]"></div> */}

      {/* Brush stroke effect at bottom - overlaps woman image */}
      <div className="absolute bottom-0 left-0 right-0 h-[150px] md:h-[200px] lg:h-[250px] pointer-events-none z-[8]">
        <Image
          src="/bgimage/bg1-cut.png"
          alt=""
          fill
          className="object-cover object-bottom"
        />
      </div>

      <div className="relative z-10 min-h-screen flex items-center">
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

              {/* Carousel Dots */}
              <div className="flex gap-2 pt-4">
                <div className="w-2 h-2 rounded-full bg-white"></div>
                <div className="w-2 h-2 rounded-full bg-white/40"></div>
                <div className="w-2 h-2 rounded-full bg-white/40"></div>
              </div>
            </div>

            {/* Right Side - Woman Image in Circle */}
            <div className="relative h-[500px] sm:h-[600px] lg:h-[700px] flex items-center justify-center lg:justify-end z-[1]">
              {/* Circular background */}
              <div className="absolute right-0 left-[-15%] top-2/3 -translate-y-1/2 w-[400px] h-[400px] sm:w-[500px] sm:h-[500px] lg:w-[800px] lg:h-[800px] z-[1]">
                <Image
                  src="/heroSection/circle.png"
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

              {/* Woman Image - appears behind brush stroke at bottom */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[420px] h-[580px] sm:w-[520px] sm:h-[700px] lg:w-[920px] lg:h-[1220px] z-[6]">
                <Image
                  src="/heroSection/img.png"
                  alt="Trust the hands of experience"
                  fill
                  className="object-cover  object-center"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
