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
    <section className="relative min-h-screen w-full overflow-visible bg-[#6D371B] ">
      {/* Decorative texture overlay */}
      <div className="absolute inset-0 bg-[url('/textures/grain.png')] opacity-20 mix-blend-overlay pointer-events-none" />

      <div className="relative z-10 min-h-screen flex items-center py-12 sm:py-16 md:py-20">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-8 sm:gap-10 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-6 sm:space-y-8 md:space-y-12 lg:pr-6 text-center">
              {/* Heading */}
              <h1 className="mx-auto text-white font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[3.0rem] xl:text-[4rem] leading-[1.15] font-semibold max-w-[900px]">
                One stop shop for Non-invasive,
                <br />
                Minimal Invasive, Invasive Surgeries
              </h1>

              {/* Category Cards */}
              <div className="space-y-3 sm:space-y-4 md:space-y-5">
                {/* Top Row - 5 cards centered */}
                <div className="flex justify-center">
                  <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
                    {categories.slice(0, 5).map((category) => (
                      <div
                        key={category.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={category.highlighted}
                        className={`group relative z-[50] rounded-[22px] p-3 sm:p-4 md:p-5 lg:p-6 transition-all duration-300 transform-gpu focus:outline-none focus:ring-4 focus:ring-[#E8B86D]/30 cursor-pointer ${
                          category.highlighted
                            ? "bg-[#6b3618]/60 backdrop-blur-sm border-4 border-[#E8B86D] shadow-[0_10px_30px_rgba(232,184,109,0.18)]"
                            : "bg-[#5A2E17]/50 backdrop-blur-sm border border-[#8B5A3C]/30 hover:border-[#E8B86D]/40"
                        }`}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.currentTarget.click?.();
                          }
                        }}
                      >
                        {/* Icon and Label */}
                        <div className="flex flex-col items-center justify-center space-y-1.5 sm:space-y-2 md:space-y-3">
                          <div className="relative z-[50] w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14">
                            <Image
                              src={category.icon}
                              alt={category.name}
                              fill
                              className="object-contain filter brightness-110"
                            />
                          </div>

                          {/* Label */}
                          <span
                            className={`text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-medium tracking-wide text-center leading-tight ${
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
                          <div className="absolute inset-0 rounded-[22px] bg-gradient-to-br from-[#E8B86D]/18 to-transparent opacity-100 pointer-events-none" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Row - 3 cards centered */}
                <div className="flex justify-center">
                  <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 w-full max-w-[600px]">
                    {categories.slice(5, 8).map((category) => (
                      <div
                        key={category.id}
                        role="button"
                        tabIndex={0}
                        aria-pressed={category.highlighted}
                        className="group relative z-[50] rounded-[22px] p-3 sm:p-4 md:p-5 lg:p-6 bg-[#5A2E17]/60 backdrop-blur-sm border border-[#8B5A3C]/40 transition-all duration-300 hover:scale-105 hover:border-[#E8B86D]/40 cursor-pointer transform-gpu focus:outline-none focus:ring-4 focus:ring-[#E8B86D]/20"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.currentTarget.click?.();
                          }
                        }}
                      >
                        {/* Icon and Label */}
                        <div className="flex flex-col items-center justify-center space-y-1.5 sm:space-y-2 md:space-y-3">
                          <div className="relative z-[50] w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-14 lg:h-14">
                            <Image
                              src={category.icon}
                              alt={category.name}
                              fill
                              className="object-contain filter brightness-110"
                            />
                          </div>

                          {/* Label */}
                          <span className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm font-medium text-white tracking-wide text-center leading-tight">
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
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px] flex items-end justify-end  overflow-visible hidden lg:block">
              <div className="absolute right-[-60%] lg:right-[-60%] bottom-[-20%] w-[160%] h-[160%] lg:w-[190%] lg:h-[160%] z-[20]">
                <Image
                  src="/logo/hand.png"
                  alt="Hand holding pink rose"
                  fill
                  className="object-cover z-[40]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brush stroke effects - Bottom */}
      {/* <div className="absolute bottom-[-90px] left-0 right-0 w-full h-[180px] md:h-[250px] lg:h-[300px] pointer-events-none z-[0] overflow-visible">
        <div className="absolute inset-0 bg-gradient-to-t to-transparent"></div>
        <Image
          src="/bgimage/bg4-cut2.png"
          alt=""
          fill
          className="object-cover object-bottom"
          unoptimized
          priority
        />
      </div> */}
    </section>
  );
}
