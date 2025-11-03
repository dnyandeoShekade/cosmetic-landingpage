import Image from "next/image";
import React from "react";

export default function WhyCCRS() {
  return (
    <section className="bg-[#EDEDED] text-gray-800 py-16 md:py-20 px-6 md:px-12 lg:px-20 relative -mt-16 md:-mt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bgimage/bg4.jpg"
          alt=""
          fill
          className="object-cover opacity-30"
          quality={90}
        />
      </div>

      <div className="max-w-[1180px] mx-auto relative z-10">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12 mt-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold text-gray-900">
            Why CCRS
          </h2>
          <p className="mt-4 text-xs md:text-sm max-w-3xl mx-auto text-gray-600 leading-relaxed">
            Our dedicated team of professionals provides top-notch surgical
            services in a modern, comfortable environment. Explore our gallery
            to see the advanced facilities and compassionate care that set us
            apart in the field of surgery.
          </p>
        </header>

        {/* Content Card */}
        <div className="relative bg-white rounded-tl-[100px] rounded-bl-[0px] rounded-br-[70px] rounded-tr-[0px] shadow-xl overflow-hidden">
          <div className="flex flex-col lg:flex-row items-stretch">
            {/* Left image section */}
            <div className="w-full lg:w-[45%] p-6 md:p-8 lg:p-10 flex items-center justify-center bg-white">
              <div className="relative w-full h-[240px] sm:h-[280px] md:h-[300px] rounded-tl-[70px] rounded-lg overflow-hidden">
                <Image
                  src="/ccrs/clinic.png"
                  alt="CCRS Clinic Interior"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right content section */}
            <div className="w-full lg:w-[55%] p-8 sm:p-10 md:p-12 lg:p-14 flex flex-col justify-center bg-white">
              {/* Title with arrows */}
              <div className="mb-8 md:mb-10">
                <div className="flex items-center justify-between pb-4 border-b border-gray-300">
                  <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-black">
                    Discover What Sets Us Apart
                  </h3>
                  <div className="flex items-center gap-2">
                    {/* Left arrow with low opacity */}
                    <button className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition opacity-30">
                      <svg
                        className="w-4 h-4 md:w-5 md:h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>
                    {/* Right arrow */}
                    <button className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition">
                      <svg
                        className="w-4 h-4 md:w-5 md:h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* Subtitle */}
              <h4 className="text-sm md:text-base font-bold text-gray-900 mb-6 md:mb-8">
                Expert Plastic Surgery Services
              </h4>

              {/* Two column list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-8 md:mb-10">
                <div className="flex items-start">
                  <span className="text-gray-400 mr-3 text-lg">+</span>
                  <span className="text-xs md:text-sm text-gray-600">
                    Comprehensive Treatments
                  </span>
                </div>
                <div className="flex items-start">
                  <span className="text-gray-400 mr-3 text-lg">+</span>
                  <span className="text-xs md:text-sm text-gray-600">
                    State-of-the-Art Technology
                  </span>
                </div>
                <div className="flex items-start">
                  <span className="text-gray-400 mr-3 text-lg">+</span>
                  <span className="text-xs md:text-sm text-gray-600">
                    Highly Skilled Surgeons
                  </span>
                </div>
                <div className="flex items-start">
                  <span className="text-gray-400 mr-3 text-lg">+</span>
                  <span className="text-xs md:text-sm text-gray-600">
                    Focused on Results
                  </span>
                </div>
                <div className="flex items-start">
                  <span className="text-gray-400 mr-3 text-lg">+</span>
                  <span className="text-xs md:text-sm text-gray-600">
                    Personalized Care
                  </span>
                </div>
                <div className="flex items-start">
                  <span className="text-gray-400 mr-3 text-lg">+</span>
                  <span className="text-xs md:text-sm text-gray-600">
                    Patient-Centered Approach
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              <div>
                <button className="px-8 md:px-10 py-3 border-2 border-[#4A90E2] text-[#4A90E2] font-semibold text-xs md:text-sm tracking-wide rounded hover:bg-[#4A90E2] hover:text-white transition-all">
                  BOOK APPOINTMENT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
