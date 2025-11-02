'use client';

import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const uspItems = [
  {
    id: 1,
    image: '/ups/ups-1.png',
    title: 'VASER',
    description:
      'VASER (Vibration Amplification of Sound Energy at Resonance) is an advanced liposuction technique',
  },
  {
    id: 2,
    image: '/ups/ups-2.png',
    title: 'BODYTite',
    description:
      'BODYTite is a cutting-edge radiofrequency-assisted liposuction technique that delivers exceptional body contouring',
  },
  {
    id: 3,
    image: '/ups/ups-3.png',
    title: 'FACETite',
    description:
      'FaceTite™ is a body contouring procedure that also provides significant skin contraction',
  },
  {
    id: 4,
    image: '/ups/ups-4.png',
    title: 'Morpheus8',
    description:
      'Morpheus8 is a minimally invasive device for fractional coagulation of subcutaneous tissue',
  },
  {
    id: 5,
    image: '/ups/ups-1.png',
    title: 'VASER',
    description:
      'VASER (Vibration Amplification of Sound Energy at Resonance) is an advanced liposuction technique',
  },
  {
    id: 6,
    image: '/ups/ups-2.png',
    title: 'BODYTite',
    description:
      'BODYTite is a cutting-edge radiofrequency-assisted liposuction technique that delivers exceptional body contouring',
  },
];

export default function UspsNew() {
  return (
    <section className="relative pt-16 md:pt-20 lg:pt-24 pb-32 md:pb-40 lg:pb-48 overflow-visible">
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
      <div className="relative z-1">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 px-6 md:px-12">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-normal text-[#3D2817] mb-4">
            Our USPs
          </h2>
          <p className="text-sm md:text-base text-[#5D4A3A] max-w-3xl mx-auto leading-relaxed">
            Our commitment to excellence ensures the highest standards of safety, precision, and personalized treatment, setting us
            apart as a leader in the field.
          </p>
        </div>

        {/* USP Cards Carousel */}
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
              slidesToScroll: 1,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {uspItems.map((item) => (
                <CarouselItem key={item.id} className="pl-4 basis-full sm:basis-1/2 lg:basis-1/4">
                  <div className="group relative bg-[#F5EBE0] rounded-tl-[40px] rounded-br-[40px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                    {/* Image Section - Shorter height */}
                    <div className="relative w-full h-[180px] sm:h-[200px] md:h-[220px] overflow-hidden bg-gradient-to-br from-[#7D5A50] to-[#5A3D35]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />                
                    </div>

                    {/* Content Section - Compact */}
                    <div className="p-4 md:p-5 bg-[#F5EBE0]">
                      {/* Title with yellow underline */}
                      <div className="mb-2">
                        <h3 className="text-base md:text-lg font-serif font-bold text-[#3D2817] mb-1.5">
                          {item.title}
                        </h3>
                        <div className="w-16 h-[3px] bg-[#E8B86D] rounded-full" />
                      </div>

                      {/* Description */}
                      <p className="text-xs md:text-sm text-[#5D4A3A] leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Carousel Progress Line */}
        <div className="mt-12 md:mt-16 max-w-[600px] mx-auto px-6">
          <div className="w-full h-[6px] bg-[#8B6B47]/40 rounded-full overflow-hidden">
            <div className="h-full bg-[#8B6B47] rounded-full w-[45%]" />
          </div>
        </div>
      </div>
    </section>
  );
}
