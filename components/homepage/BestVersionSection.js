"use client";

import { useState, useRef } from "react";
import Image from "next/image";

// Use images from the public folder via string paths to avoid import issues
const bg4 = "/bgimage/bg4.jpg";
const serviceImg = "/services/service-img.png";
const circleContact = "/services/circle-contact.png";
const arrow = "/svg/arrow.svg";

export default function BestVersionSection() {
  const scrollContainerRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const services = [
    // {
    //   id: 1,
    //   title: "Rhinoplasty",
    //   description: "Achieve the perfect balance with rhinoplasty",
    //   image: "/services/service-img.png",
    // },
    {
      id: 2,
      title: "Dimple Creation",
      description: "Achieve the perfect balance with rhinoplasty",
      image: "/services/services-1.png",
    },
    {
      id: 3,
      title: "Rhinoplasty",
      description: "Achieve the perfect balance with rhinoplasty",
      image: "/services/services-2.png",
    },
    {
      id: 4,
      title: "Dimple Creation",
      description: "Achieve the perfect balance with rhinoplasty",
      image: "/services/services.png",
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
                  className="absolute -left-20 md:-left-24 lg:-left-28 xl:-left-32 bottom-0 translate-y-1/2 blur-sm z-0 scale-[2.5]"
                  width={500}
                  height={500}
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
            <div className="relative lg:-ml-[90px] xl:-ml-[100px] 2xl:-ml-[120px] mb-50 z-30 lg:pl-12 xl:pl-16">
              {/* Heading */}
              <div className="mt-1 mb-8 md:mb-10 relative z-40">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-[#4a3728] leading-[1.15] tracking-tight">
                  Let&apos;s make your{" "}
                  <span className="relative">
                    best version
                    <div className="absolute bottom-2 left-0 w-full h-2 bg-[#d4c5b8] opacity-30 -z-10 transform -rotate-1"></div>
                  </span>
                </h2>
              </div>

              <div className="relative z-40">
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-[#4a3728] font-sans font-normal leading-relaxed max-w-2xl">
                  Transforming lives with expert plastic surgery services
                </p>
              </div>

              {/* Service cards */}
              <div className="relative mb-6 lg:mt-8 xl:mt-10 2xl:mt-12 z-20">
                <div
                  ref={scrollContainerRef}
                  className="flex gap-4 md:gap-5 lg:gap-6 overflow-x-auto pb-4 scroll-smooth scrollbar-hide [scrollbar-width:none] [-ms-overflow-style:none]"
                >
                  {services.map((service) => {
                    return (
                      <div
                        key={service.id}
                        className="relative shrink-0 w-[280px] sm:w-[300px] md:w-[320px] lg:w-[340px] xl:w-[360px] bg-[#be9987] overflow-hidden group transition-all duration-300 hover:shadow-lg rounded-[32px_0_32px_0] border border-[#E5DCD7]"
                      >
                        {/* Card image with background */}
                        <div className="relative p-3 bg-[#be9987]">
                          <div className="relative h-[180px] sm:h-[200px] md:h-[220px] lg:h-[240px] xl:h-[260px] overflow-hidden rounded-[24px_0_24px_0] shadow-sm">
                            <Image
                              src={service.image}
                              alt={service.title}
                              className="object-cover object-center group-hover:scale-105 transition-transform duration-500 w-full h-full"
                              fill
                              sizes="(max-width: 768px) 280px, (max-width: 1024px) 320px, 360px"
                              priority
                            />
                          </div>
                        </div>

                        {/* Card content */}
                        <div className="relative bg-[#be9987] px-6 py-5">
                          <div className="flex flex-col">
                            <h3 className="text-lg font-serif font-semibold text-white mb-2">
                              {service.title}
                            </h3>
                            <p className="text-sm text-white font-sans font-normal leading-relaxed mb-8">
                              {service.description}
                            </p>
                          </div>
                          <div className="absolute bottom-5 right-6">
                            <button
                              className="w-10 h-10 flex items-center justify-center  rounded-full  transition-all duration-300 hover:scale-120 "
                              aria-label={`View ${service.title} details`}
                            >
                              <Image 
                                src="/svg/arrow.svg" 
                                alt="View details" 
                                width={40} 
                                height={40} 
                                className="transform  object-contain" 
                              />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Navigation arrows */}
              <div className="flex gap-3 justify-start mt-8">
                <button
                  onClick={scrollLeft}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-white hover:text-white transition-all duration-500 flex items-center justify-center text-[#6b5d52] hover:scale-105 hover:shadow-xl shadow-md"
                  aria-label="Scroll left"
                >
                  <Image src="/svg/Arrow 1.svg" alt="Previous" width={24} height={24} className="object-contain" />
                </button>
                <button
                  onClick={scrollRight}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-white hover:text-white transition-all duration-500 flex items-center justify-center text-[#6b5d52] hover:scale-105 hover:shadow-xl shadow-md"
                  aria-label="Scroll right"
                >
                  <Image src="/svg/Arrow 1-1.svg" alt="Next" width={24} height={24} className="object-contain" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
