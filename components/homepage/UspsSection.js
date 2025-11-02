"use client";

import Image from "next/image";

const uspItems = [
  {
    id: 1,
    image: "/ups/usp-1.png",
    title: "VASER",
    description:
      "VASER (Vibration Amplification of Sound Energy at Resonance) is an advanced liposuction technique",
  },
  {
    id: 2,
    image: "/ups/usp-2.png",
    title: "BODYTite",
    description:
      "BODYTite is a cutting-edge radiofrequency-assisted liposuction technique that delivers exceptional body contouring",
  },
  {
    id: 3,
    image: "/ups/usp-3.png",
    title: "FACETite",
    description:
      "FaceTite™ is a body contouring procedure that also provides significant skin contraction",
  },
  {
    id: 4,
    image: "/ups/usp.png",
    title: "Morpheus8",
    description:
      "Morpheus8 is a minimally invasive device for fractional coagulation of subcutaneous tissue",
  },
];

export default function UspsSection() {
  return (
    <section className="relative py-16 md:py-20 lg:py-24 px-4 md:px-12 overflow-visible">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bgimage/bg3.png"
          alt=""
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Brush stroke effects - Top */}
      <div className="absolute -top-[40px] md:-top-[60px] lg:-top-[80px] left-0 right-0 w-full h-[180px] md:h-[250px] lg:h-[300px] pointer-events-none z-[60] overflow-visible">
        <Image
          src="/bgimage/bg4-cut2.png"
          alt=""
          fill
          className="object-cover object-bottom"
          unoptimized
          priority
        />
      </div>

      {/* Decorative leaf - top left */}
      <div className="absolute left-0 top-10 w-[150px] h-[200px] opacity-30 pointer-events-none z-[1]">
        <Image
          src="/usps/leaf-left.png"
          alt=""
          fill
          className="object-contain"
          unoptimized
        />
      </div>

      {/* Decorative leaf - top right */}
      <div className="absolute right-0 top-0 w-[120px] h-[180px] opacity-30 pointer-events-none z-[1]">
        <Image
          src="/usps/leaf-right.png"
          alt=""
          fill
          className="object-contain"
          unoptimized
        />
      </div>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
            Our USPs
          </h2>
          <p className="text-sm md:text-base text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our commitment to excellence ensures the highest standards of
            safety, precision, and personalized treatment, setting us apart as a
            leader in the field.
          </p>
        </div>

        {/* USP Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {uspItems.map((item) => (
            <div
              key={item.id}
              className="group relative bg-[#fbf6f3] rounded-tl-[40px] rounded-br-[40px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-[#e6d2c4]"
            >
              {/* Image Section */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#7f5b51] to-[#5f4438]">
                {/* clip the top of image to match card radii */}
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Circular/radial overlay (CSS fallback instead of missing asset) */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle at 25% 25%, rgba(255,255,255,0.06) 0%, transparent 25%), radial-gradient(circle at 75% 75%, rgba(0,0,0,0.03) 0%, transparent 35%)",
                      opacity: 0.12,
                    }}
                  />
                </div>

                {/* Yellow separator strip under image */}
                <div className="absolute left-4 right-4 -bottom-3 h-3 bg-[#D4A574] rounded-xl shadow-sm" />
              </div>

              {/* Text Content */}
              <div className="p-6 pt-10 md:p-6 bg-[#fbf6f3]">
                <div className="mb-4">
                  <h3 className="text-lg md:text-xl font-serif font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <div className="w-20 h-1 bg-[#D4A574] rounded-full" />
                </div>

                <p className="text-xs md:text-sm text-gray-600 leading-relaxed min-h-[56px]">
                  {item.description}
                </p>
              </div>

              {/* Bottom Accent Line */}
              <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-[#D4A574] via-[#C9A896] to-[#D4A574] rounded-bl-[40px] rounded-br-[40px]" />
            </div>
          ))}
        </div>

        {/* Centered progress bar beneath cards */}
        <div className="mt-10 flex justify-center">
          <div className="w-[70%] md:w-[50%] lg:w-[40%] h-3 bg-[#E4C6B1] rounded-full relative">
            <div className="absolute left-1 top-0 bottom-0 w-[30%] bg-[#8B5B3F] rounded-full" />
            <div className="absolute left-[30%] top-[-6px] w-3 h-3 bg-[#6B4030] rounded-full shadow-md" />
          </div>
        </div>
      </div>
    </section>
  );
}
