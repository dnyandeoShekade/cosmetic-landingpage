'use client';

import Image from 'next/image';

export default function TestimonialHero() {
  const avatars = [
    '/review/users-1.png',
    '/review/users-2.png',
    '/review/users-3.png',
    '/review/users-4.png',
    '/review/users.png',
  ];

  return (
    <section className="relative min-h-[110vh] lg:min-h-[120vh] w-full overflow-hidden">
      {/* Main background - stops before top and bottom brushstrokes */}
      <div className="absolute inset-0 top-[80px] sm:top-[100px] md:top-[120px] bottom-[80px] sm:bottom-[100px] md:bottom-[120px] bg-[#D97F70] z-0"></div>
      
      {/* Brushstroke texture at top */}
      <div className="absolute top-0 left-0 right-0 h-[80px] sm:h-[100px] md:h-[120px] pointer-events-none z-[5]">
        <Image
          src="/bgimage/bg5-cut.png"
          alt=""
          fill
          className="object-cover object-top"
        />
      </div>

      {/* Brushstroke texture at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[80px] sm:h-[100px] md:h-[120px] pointer-events-none z-[5]">
        <Image
          src="/bgimage/bg5-cut2.png"
          alt=""
          fill
          className="object-cover object-bottom"
        />
      </div>

      <div className="relative z-[50] h-full flex items-end pb-8 sm:pb-12 md:pb-16 lg:pb-20">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-end">
            
            {/* Left Content - Testimonial Card */}
            <div className="space-y-4 lg:space-y-5 w-full">
              {/* Heading */}
              <div className="space-y-2 sm:space-y-3">
                <h1 className="text-white text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-serif leading-tight">
                  See what our clients say!
                </h1>
                <p className="text-white/90 text-xs sm:text-sm lg:text-base leading-relaxed max-w-md">
                  Hear directly from those who have experienced our services firsthand. Our clients' stories and testimonials reflect the exceptional care
                </p>
              </div>

              {/* Testimonial Card */}
              <div className="bg-[#FAF5F2] rounded-br-[32px] rounded-tl-[32px] p-4 sm:p-5 lg:p-6 shadow-xl w-full max-w-[580px] lg:max-w-[620px] relative z-20">
                {/* Video Thumbnail */}
                <div className="relative w-full aspect-video rounded-br-[24px] rounded-tl-[24px] overflow-hidden mb-3 sm:mb-4 group cursor-pointer">
                  <Image
                    src="/review/video.png"
                    alt="Rhinoplasty Journey"
                    fill
                    className="object-cover"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="  rounded-full  flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Image
                        src="/svg/play.svg"
                        alt="Play"
                        width={56}
                        height={56}
                        className="ml-1 object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl lg:text-2xl font-serif text-[#2E211C] mb-2 sm:mb-3">
                  Rhinoplasty Journey
                </h3>

                {/* Description */}
                <p className="text-[#6B5D4F] text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3">
                  Undergoing rhinoplasty was a life-changing experience for me. The procedure was smooth, and the results exceeded my expectations
                </p>

                {/* Author */}
                <p className="text-[#2E211C] font-semibold text-sm mb-3 sm:mb-4">
                  - Michael Steven
                </p>

                {/* Avatar Row */}
                <div className="flex items-center -space-x-2">
                  {avatars.map((avatar, index) => (
                    <div
                      key={index}
                      className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-white overflow-hidden"
                    >
                      <Image
                        src={avatar}
                        alt={`Client ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side - Hand with Daisies */}
            <div className="relative h-[550px] sm:h-[620px] lg:h-[720px] xl:h-[780px] flex items-center justify-end z-[100] overflow-visible lg:-mr-16 xl:-mr-36 -mb-8 sm:-mb-10 lg:-mb-20">
              {/* Hand with flowers */}
              <div className="relative w-full border lg:w-[108%] xl:w-[79%] h-full z-[100]">
                <Image
                  src="/review/hand-1.png"
                  alt="Hand holding white daisies"
                  fill
                  className="object-cover overflow-visible object-right-bottom"
                  priority
                />
              </div>

              {/* RealSelf Button - Bottom Right */}
              <div className="absolute bottom-6 right-4 sm:bottom-8 sm:right-6 lg:bottom-12 lg:right-8 z-[200]">
                <button className="bg-[#6B4E3D] text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-5 rounded-lg shadow-2xl hover:bg-[#5A3E2D] transition-all duration-300 group min-w-[160px] sm:min-w-[200px] lg:min-w-[240px]">
                  <div className="flex flex-col items-center">
                    <span className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold mb-0.5">realself.</span>
                    <span className="text-[10px] sm:text-xs lg:text-sm underline group-hover:no-underline transition-all">
                      View Testimonial
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add floating animations */}
   
    </section>
  );
}
