"use client";

import { useState, useRef } from "react";
import Image from "next/image";

// Use images from the public folder via string paths to avoid import issues
const bg4 = "/bgimage/bg4.jpg";
const serviceImg = "/services/service-img.png";
const servicesImg = "/services/services.png";
const circleContact = "/services/circle-contact.png";
const arrow = "/svg/arrow.svg";

export default function BestVersionSection() {
  const scrollContainerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const services = [
    {
      id: 1,
      title: "Rhinoplasty",
      description: "Achieve the perfect balance with rhinoplasty",
      image: serviceImg,
    },
    {
      id: 2,
      title: "Dimple Creation",
      description: "Achieve the perfect balance with rhinoplasty",
      image: serviceImg,
    },
    {
      id: 3,
      title: "Rhinoplasty",
      description: "Achieve the perfect balance with rhinoplasty",
      image: serviceImg,
    },
    {
      id: 4,
      title: "Dimple Creation",
      description: "Achieve the perfect balance with rhinoplasty",
      image: serviceImg,
    },
  ];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
      setCurrentIndex(Math.max(0, currentIndex - 1));
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
      setCurrentIndex(Math.min(services.length - 1, currentIndex + 1));
    }
  };

  return (
    <section className="relative w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bg4}
          alt="Background"
          fill
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
      </div>

      {/* Main content */}
      <div className="relative z-20 pt-16 md:pt-20 lg:pt-24 pb-20 px-4 md:px-8 lg:px-12 xl:px-16 2xl:px-20">
        <div className="max-w-[1600px] mx-auto">
          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 xl:gap-16 items-center">
            {/* Left side */}
            <div className="relative w-full flex-shrink-0 lg:h-[650px] xl:h-[750px] 2xl:h-[850px] z-10">
              <div className="relative w-[160%] h-[500px] md:h-[600px] lg:h-full -translate-x-4 md:-translate-x-6 lg:-translate-x-8 xl:-translate-x-12 overflow-visible">
                {/* Circle background */}
                <Image
                  src={circleContact}
                  alt="decorative circle"
                  className="absolute -left-20 md:-left-24 lg:-left-28 xl:-left-32 top-1/2 -translate-y-1/2 blur-sm z-0 scale-[2.5]"
                  width={900}
                  height={900}
                />

                {/* Girl image */}
                <Image
                  src={serviceImg}
                  alt="Service"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 33vw"
                  className="relative z-30 object-cover rounded-lg"
                  priority
                  style={{
                    objectPosition: "80% 50%",
                    transform: "scale(1.5) translateX(-5%)",
                    transformOrigin: "center center",
                  }}
                />
              </div>
            </div>

            {/* Right side content */}
            <div className="relative lg:-ml-[90px] border xl:-ml-[100px] 2xl:-ml-[120px] mb-50 z-30 lg:pl-12 xl:pl-16">
              {/* Heading */}
              <div className="mt-1 mb-6 relative z-40">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#4a3728] leading-[1.15]">
                  Let&apos;s make your best version
                </h2>
              </div>

              <div className="-mt-1 md:mt-3 relative z-40">
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#4a3728] font-sans font-normal leading-relaxed">
                  Transforming lives with expert plastic surgery services
                </p>
              </div>

              {/* Service cards */}
              <div className="relative mb-6 lg:mt-4 xl:mt-6 2xl:mt-8 z-20">
                <div
                  ref={scrollContainerRef}
                  className="flex gap-4 md:gap-5 lg:gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none]"
                >
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="relative shrink-0 w-72 sm:w-[300px] md:w-[320px] lg:w-[360px] xl:w-[400px] bg-[#d4c5b8] overflow-hidden group transition-all duration-300 hover:shadow-xl rounded-[24px_0_24px_0] hover:scale-[1.02]"
                    >
                      {/* Card image */}
                      <div className="relative h-[120px] sm:h-[140px] md:h-40 lg:h-[180px] xl:h-[200px] p-2 md:p-3 overflow-hidden rounded-[24px_0_0_0]">
                        <Image
                          src={servicesImg}
                          alt={service.title}
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-300 rounded-[24px_0_0_0]"
                          fill
                        />
                      </div>

                      {/* Card content */}
                      <div className="relative bg-[#d4c5b8] flex flex-col">
                        <div className="p-3 md:p-4 lg:p-5 flex flex-col flex-1">
                          <h3 className="text-sm sm:text-base md:text-base lg:text-lg font-serif font-bold text-[#4a3728] mb-2">
                            {service.title}
                          </h3>
                          <p className="text-xs md:text-xs lg:text-sm text-[#4a3728] font-sans font-normal leading-relaxed">
                            {service.description}
                          </p>
                        </div>

                        {/* Action button */}
                        <div className="flex justify-end px-3 md:px-4 lg:px-5 pb-3 md:pb-4 lg:pb-5 pt-1">
                          <button className="w-10 h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full bg-[#4a3728] hover:bg-[#3d2e22] transition-colors duration-300 flex items-center justify-center shadow-lg">
                            <Image
                              src={arrow}
                              alt="Arrow"
                              width={24}
                              height={24}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation arrows */}
              <div className="flex gap-4 md:gap-5 justify-start mt-6 md:mt-8">
                <button
                  onClick={scrollLeft}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-white border-2 border-[#6b5d52] hover:bg-[#6b5d52] hover:text-white transition-all duration-300 flex items-center justify-center text-[#6b5d52] hover:scale-105 font-bold text-xl md:text-2xl shadow-md"
                  aria-label="Scroll left"
                >
                  ←
                </button>
                <button
                  onClick={scrollRight}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-white border-2 border-[#6b5d52] hover:bg-[#6b5d52] hover:text-white transition-all duration-300 flex items-center justify-center text-[#6b5d52] hover:scale-105 font-bold text-xl md:text-2xl shadow-md"
                  aria-label="Scroll right"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
