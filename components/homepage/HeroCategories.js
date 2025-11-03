"use client";

import Image from "next/image";

const categories = [
  {
    id: 1,
    name: "FACE",
    icon: "/icons/icons (1).svg",
    highlighted: false,
  },
  {
    id: 2,
    name: "BREAST",
    icon: "/icons/icons (2).svg",
    highlighted: false,
  },
  {
    id: 3,
    name: "GLOW CLINIC",
    icon: "/icons/icons (3).svg",
    highlighted: true,
  },
  {
    id: 4,
    name: "HAIR",
    icon: "/icons/icons (4).svg",
    highlighted: false,
  },
  {
    id: 5,
    name: "BODY",
    icon: "/icons/icons (5).svg",
    highlighted: false,
  },
  {
    id: 6,
    name: "SRS",
    icon: "/icons/icons (6).svg",
    highlighted: false,
  },
  {
    id: 7,
    name: "WEIGHT LOSS",
    icon: "/icons/icons (7).svg",
    highlighted: false,
  },
  {
    id: 8,
    name: "OCCULOPLASTIC",
    icon: "/icons/icons (8).svg",
    highlighted: false,
  },
];

export default function HeroCategories() {
  return (
    <section className="relative min-h-screen w-full overflow-x-clip overflow-y-visible bg-[#6D371B] ">
      {/* Decorative texture overlay */}
      <div className="absolute inset-0 bg-[url('/textures/grain.png')] opacity-20 mix-blend-overlay pointer-events-none" />

      <div className="relative z-20 min-h-screen flex items-center py-6 sm:py-16 md:py-20">
        <div className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1  lg:grid-cols-[1.3fr_0.7fr] gap-8 sm:gap-10 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6  sm:space-y-8 md:space-y-12 lg:pr-6 text-center">
              {/* Heading */}
              <h1 className="mx-auto text-white font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[3.0rem] xl:text-[49px] leading-[1.0] font-light w-full">
                One stop shop for Non-invasive,
                <br />
                Minimal Invasive, Invasive Surgeries
              </h1>

              {/* Category Cards */}
              <div className="space-y-3 sm:space-y-4 md:space-y-5">
                {/* Top Row - 5 cards centered */}
                <div className="flex justify-center">
                  <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
                    {categories.slice(0, 5).map((category) => (
                      <div
                        key={category.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={category.highlighted}
                        className={`group relative z-[50] rounded-br-[50px] rounded-tl-[50px]  p-4  sm:p-5 md:p-6 lg:p-7 xl:p-8 transition-all duration-300 transform-gpu focus:outline-none focus:ring-2 focus:ring-[#E8B86D]/30 cursor-pointer min-w-[90px] sm:min-w-[100px] md:min-w-[120px] lg:min-w-[150px] ${
                          category.highlighted
                            ? "bg-[#96634b] backdrop-blur-sm border-3 border-[#D4A574] shadow-[0_10px_30px_rgba(212,165,116,0.25)]"
                            : "bg-[#96634b] backdrop-blur-sm border-2 border-[#8B5A3C]/40 hover:border-[#D4A574]/50"
                        }`}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.currentTarget.click?.();
                          }
                        }}
                      >
                        {/* Icon and Label */}
                        <div className="flex flex-col items-center  justify-center space-y-1.5 sm:space-y-2 md:space-y-3">
                          <div className="relative z-[50] w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-18 xl:h-18">
                            <Image
                              src={category.icon}
                              alt={category.name}
                              fill
                              className="object-contain filter brightness-110"
                            />
                          </div>

                          {/* Label */}
                          <span
                            className={`text-[9px] sm:text-[11px] md:text-xs lg:text-sm xl:text-base font-medium tracking-wide text-center leading-tight ${
                              category.highlighted
                                ? "text-[#fff]"
                                : "text-white"
                            }`}
                          >
                            {category.name}
                          </span>
                        </div>

                        {/* Glow effect for highlighted card */}
                        {category.highlighted && (
                          <div className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-[#D4A574]/18 to-transparent opacity-100 pointer-events-none" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Row - 3 cards centered */}
                <div className="flex justify-center">
                  <div className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6 w-full max-w-[600px]">
                    {categories.slice(5, 8).map((category) => (
                      <div
                        key={category.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={category.highlighted}
                        className="group relative z-[50] rounded-br-[50px] rounded-tl-[50px] p-4 sm:p-5 md:p-6 lg:p-7 xl:p-8 bg-[#96634b] backdrop-blur-sm border-2 border-[#8B5A3C]/40 transition-all duration-300 hover:scale-105 hover:border-[#D4A574]/50 cursor-pointer transform-gpu focus:outline-none focus:ring-4 focus:ring-[#D4A574]/20 min-w-[90px] sm:min-w-[100px] md:min-w-[120px] lg:min-w-[140px]"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.currentTarget.click?.();
                          }
                        }}
                      >
                        {/* Icon and Label */}
                        <div className="flex flex-col items-center justify-center space-y-1.5 sm:space-y-2 md:space-y-3">
                          <div className="relative z-[50] w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 xl:w-18 xl:h-18">
                            <Image
                              src={category.icon}
                              alt={category.name}
                              fill
                              className="object-contain filter brightness-110"
                            />
                          </div>

                          {/* Label */}
                          <span className="text-[9px] sm:text-[11px] md:text-xs lg:text-sm xl:text-base font-medium text-white tracking-wide text-center leading-tight">
                            {category.name}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side - Hand Image */}
           <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] flex items-end justify-end overflow-visible hidden lg:block z-[100]">
              <div className="absolute right-[-60%] lg:right-[-80%] bottom-[-28%] w-[160%] h-[160%] lg:w-[190%] lg:h-[170%] z-[100]">
                <Image
                  src="/logo/hand.png"
                  alt="Hand holding pink rose"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Background Image */}
      <div className="absolute bottom-0 md:-bottom-[20px] lg:-bottom-[120px] left-0 right-0 w-full h-[120px] md:h-[180px] lg:h-[250px] pointer-events-none z-[15]">
        <Image
          src="/bgimage/bg2.png"
          alt=""
          fill
          className="object-cover object-top"
          unoptimized
        />
      </div>
    </section>
  );
}
