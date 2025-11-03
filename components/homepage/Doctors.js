import Image from 'next/image';
import React from 'react';

export default function OurSpecialistDoctors() {
  return (
    <section className="text-white py-12 md:py-16 lg:py-20 px-6 bg-[#CAA891] md:px-12 lg:px-20 relative overflow-visible min-h-[85vh]">
      {/* Top decorative brush texture */}
      <div className="absolute -top-[30px] md:-top-[40px] lg:-top-[50px] left-0 right-0 w-full h-[90px] md:h-[120px] lg:h-[150px] pointer-events-none z-20">
        <Image
          src="/bgimage/bg4-cut.png"
          alt=""
          fill
          className="object-cover object-bottom"
          unoptimized
        />
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        <header className="text-center mb-12 lg:mb-10 mt-7">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">Our Specialist Doctors</h2>
          <p className="mt-4 text-sm md:text-base lg:text-lg max-w-4xl mx-auto text-opacity-90">
            Meet the skilled professionals behind our transformative treatments. Each of our specialist doctors brings extensive experience and a commitment to excellence, ensuring personalized care and exceptional results.
          </p>
        </header>

        <div className="relative bg-transparent rounded-[24px] overflow-visible">
          <div className="flex flex-col lg:flex-row items-stretch gap-6 lg:gap-8">
            {/* Left image section */}
            <div className="w-full lg:w-[45%] flex justify-center z-[30] lg:justify-start">
              <div className="relative w-[360px] sm:w-[420px] md:w-[520px] lg:w-[580px] xl:w-[620px] h-[420px] sm:h-[480px] md:h-[580px] lg:h-[640px] xl:h-[680px] bg-[#b3785f] rounded-tl-[0px] rounded-tr-[48px] rounded-bl-[12px] rounded-br-[0px] overflow-hidden shadow-md">
                <Image
                  src="/Doctors/dr.png"
                  alt="Doctor"
                  fill
                  sizes="(max-width: 768px) 360px, 520px"
                  className="object-cover object-center"
                />

                {/* Static arrows */}
                <div className="absolute left-1/2 transform -translate-x-1/2 bottom-6 flex gap-3 z-10">
                  <button className="w-12 h-10 bg-white text-black/80 rounded-md flex items-center justify-center shadow hover:bg-gray-100 transition-colors">
                    <Image src="/svg/Arrow 1.svg" alt="Previous" width={20} height={20} className="object-contain" />
                  </button>
                  <button className="w-12 h-10 bg-white text-black/80 rounded-md flex items-center justify-center shadow hover:bg-gray-100 transition-colors">
                    <Image src="/svg/Arrow 1-1.svg" alt="Next" width={20} height={20} className="object-contain" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right text content */}
            <div className="w-full lg:w-[55%] flex flex-col justify-center pl-0 lg:pl-8 xl:pl-12 pr-4">
              <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white">Sameer Karkhanis, MD</h3>
              <p className="mt-3 text-base md:text-lg font-medium text-white/90">Board-Certified Mumbai Plastic Surgeon</p>

              <p className="mt-8 text-base md:text-lg text-white/90 max-w-2xl leading-relaxed">
                Chief Plastic Surgeon & the Director at CCRS is a qualified Aesthetic Plastic and Reconstructive Surgeon. He is Board Certified, with the qualification of DNB Plastic Surgery (Diplomate of National Board). He is an active member of the International Society of Aesthetic Plastic Surgery.
              </p>

              <div className="mt-10">
                <button className="px-8 py-4 text-base md:text-lg border-2 border-white text-white font-semibold rounded-sm hover:bg-white/10 transition">MEET DR. SAMEER</button>
              </div>
            </div>
          </div>

          {/* Certification badges - Positioned at bottom overlapping */}
          <div className="absolute bottom-0 left-0  right-0 lg:left-[35%] lg:right-0 mb-6 sm:-mb-8 lg:mb-0 mx-4 lg:mx-8 bg-white text-black  rounded-br-[40px] sm:rounded-br-[24px] shadow-lg p-4 sm:p-5 lg:p-6 z-10">
            <div className="flex items-center justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-12 overflow-hidden flex-wrap">
              <Image src="/Doctors/logo.png" alt="badge" width={75} height={50} className="object-contain transition-all" />
              <Image src="/Doctors/logo-1.png" alt="badge" width={75} height={50} className="object-contain transition-all" />
              <Image src="/Doctors/logo-2.png" alt="badge" width={75} height={50} className="object-contain  transition-all" />
              <Image src="/Doctors/logo-3.png" alt="badge" width={75} height={50} className="object-contain transition-all" />
              <Image src="/Doctors/logo-4.png" alt="badge" width={75} height={50} className="object-contain  transition-all" />
            </div>
          </div>

          {/* Decorative subtle shape */}
          <div className="pointer-events-none absolute -top-8 right-12 opacity-10 w-40 h-40 rounded-full border border-white/10"></div>
        </div>
      </div>

      {/* Bottom decorative brush texture */}
      <div className="absolute -bottom-[0px]  md:-bottom-[40px] lg:-bottom-[0px] left-0 right-0 w-full h-[90px] md:h-[120px] lg:h-[150px] pointer-events-none z-1">
        <Image
          src="/Doctors/bg4-cut2.png"
          alt=""
          fill
          className="object-cover object-top"
          unoptimized
        />
      </div>
    </section>
  );
}
