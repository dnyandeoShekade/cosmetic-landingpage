"use client";

import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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
  {
    id: 5,
    image: "/ups/usp-1.png",
    title: "Advanced Care",
    description:
      "State-of-the-art treatments combining technology and expertise for optimal results",
  },
];

export default function UspsSection() {
  return (
    <section className="relative py-1 md:py-20 lg:py-40 overflow-visible">
      {/* Background Image */}
      <div className="absolute inset-0 z-[10]">
        <Image
          src="/bgimage/bg3.png"
          alt=""
          fill
          className="object-cover "
          unoptimized
        />
      </div>

      {/* Brush stroke effects - Top */}
     

      {/* Decorative leaf - top left */}
      {/* <div className="absolute left-0 top-10 w-[150px] h-[200px] opacity-30 pointer-events-none z-[1]">
        <Image
          src="/usps/leaf-left.png"
          alt=""
          fill
          className="object-contain"
          unoptimized
        />
      </div>

      {/* Decorative leaf - top right */}
      {/* <div className="absolute right-0 top-0 w-[120px] h-[180px] opacity-30 pointer-events-none z-[1]">
        <Image
g          src="/usps/leaf-right.png"
          alt=""
          fill
          className="object-contain"
          unoptimized
        />
      </div> */} 

      {/* Main Content */}
      <div className="w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 px-4">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
            Our USPs
          </h2>
          <p className="text-sm md:text-base text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Our commitment to excellence ensures the highest standards of
            safety, precision, and personalized treatment, setting us apart as a
            leader in the field.
          </p>
        </div>

        {/* USP Cards Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
            slidesToScroll: 1,
          }}
          className="w-full relative"
        >
          <CarouselContent className="-ml-0 md:-ml-2">
            {uspItems.map((item) => (
              <CarouselItem
                key={item.id}
                className="pl-0 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
              >
                <div className="group relative border rounded-tl-[80px] rounded-br-[80px]  shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-white hover:border-[#e6d2c4] h-full flex flex-col">
                  {/* Image Section with padding */}
                  <div className="relative w-full p-5 bg-[#f5e8df] rounded-tl-[80px]  pt-4 ">
                    <div className="relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br  rounded-br-[70px]  rounded-tl-[70px]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />

                      
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="p-5 pt-3 bg-[#f5e8df] rounded-br-[80px]  flex-grow flex flex-col">
                    <h3 className="text-lg md:text-xl font-serif font-bold text-gray-900 mb-3 tracking-tight">
                      {item.title}
                    </h3>

                    <p className="text-xs md:text-sm text-gray-700 leading-relaxed flex-grow">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
         
        </Carousel>

        {/* Centered progress bar beneath cards */}
        <div className="mt-12 md:mt-16 flex justify-center px-4">
          <div className="w-full md:w-[85%] lg:w-[75%] xl:w-[65%] max-w-[900px]">
            {/* Progress bar container */}
            <div className="relative h-3 md:h-3.5 bg-[#D4B5A0] rounded-full shadow-inner overflow-hidden">
              {/* Active progress */}
              <div className="absolute left-0 top-0 bottom-0 w-[35%] bg-gradient-to-r from-[#8B5B3F] to-[#6B4030] rounded-full transition-all duration-500" />
              
              {/* Progress indicator dot */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
