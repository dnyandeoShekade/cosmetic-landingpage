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
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Main background - coral/salmon color */}
      <div className="absolute inset-0 top-[60px] sm:top-[80px] md:top-[100px] bottom-[60px] sm:bottom-[80px] md:bottom-[100px] bg-[#D97F70] z-0"></div>
      
      {/* Brushstroke texture at top */}
      <div className="absolute top-0 left-0 right-0 h-[60px] sm:h-[80px] md:h-[100px] pointer-events-none z-[5]">
        <Image
          src="/bgimage/bg5-cut.png"
          alt=""
          fill
          className="object-cover object-top"
        />
      </div>

      {/* Brushstroke texture at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[60px] sm:h-[80px] md:h-[100px] pointer-events-none z-[5]">
        <Image
          src="/bgimage/bg5-cut2.png"
          alt=""
          fill
          className="object-cover object-bottom"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 min-h-screen flex items-center py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-11">
          <div className="grid grid-cols-1  lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center overflow-visible">
            
            {/* Left Content - Heading & Testimonial Card */}
            <div className="space-y-4 sm:space-y-5  lg:space-y-6 w-full">
              {/* Heading Section */}
              <div className="space-y-2 sm:space-y-3  mb-6 sm:mb-8">
                <h1 className="text-white text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif leading-tight font-normal">
                  See what our clients say!
                </h1>
                <p className="text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg">
                  Hear directly from those who have experienced our services firsthand. Our clients' stories and testimonials reflect the exceptional care
                </p>
              </div>

              {/* Testimonial Card */}
              <div className="bg-[#F5E8E0] rounded-tl-[80px] sm:rounded-tl-[100px] lg:rounded-tl-[120px] p-5 sm:p-6 lg:p-8 shadow-2xl w-full max-w-[560px] lg:max-w-[940px] xl:max-w-[920px]">
                {/* Video Thumbnail */}
                <div className="relative w-full aspect-video rounded-tl-[60px] sm:rounded-tl-[80px] lg:rounded-tl-[90px] overflow-hidden mb-4 sm:mb-5 lg:mb-6 group cursor-pointer">
                  <Image
                    src="/review/video.png"
                    alt="Rhinoplasty Journey"
                    fill
                    className="object-cover"
                  />
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <svg 
                        width="32" 
                        height="32" 
                        viewBox="0 0 24 24" 
                        fill="none"
                        className="ml-1"
                      >
                        <path d="M8 5v14l11-7z" fill="#D97F70" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif text-[#2E211C] mb-2 sm:mb-3 font-bold">
                  Rhinoplasty Journey
                </h3>

                {/* Description */}
                <p className="text-[#6B5D4F] text-sm sm:text-base leading-relaxed mb-3 sm:mb-4">
                  Undergoing rhinoplasty was a life-changing experience for me. The procedure was smooth, and the results exceeded my expectations
                </p>

                {/* Author */}
                <p className="text-[#2E211C] font-semibold text-sm sm:text-base mb-4 sm:mb-5">
                  - Michael Steven
                </p>

                {/* Avatar Row */}
                <div className="flex items-center -space-x-2 sm:-space-x-3">
                  {avatars.map((avatar, index) => (
                    <div
                      key={index}
                      className="relative w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-full border-2 sm:border-3 border-white overflow-hidden shadow-md"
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

            {/* Right Side - Hand with Daisies Image */}
            <div className="relative h-[500px] sm:h-[600px] lg:h-[700px] xl:h-[700px] flex items-center justify-end overflow-visible">
              {/* Hand with flowers - large, extends beyond boundaries, shifted far right and top */}
              <div className="absolute -top-[25%] sm:-top-[30%] lg:-top-[35%] bottom-[5%] sm:bottom-[8%] lg:bottom-[-15%] -right-[20%] sm:-right-[30%] lg:-right-[40%] xl:-right-[30%] w-[140%] sm:w-[150%] lg:w-[160%] xl:w-[180%] z-[60]">
                <div className="relative w-full h-full">
                  <Image
                    src="/review/hand-1.png"
                    alt="Hand holding white daisies"
                    fill
                    className="object-contain object-right-bottom"
                    priority
                    unoptimized
                  />
                </div>
              </div>

              {/* Floating Petals - Decorative Elements */}
            

              {/* RealSelf Badge - Bottom Right, overlapping hand */}
              <div className="absolute bottom-9 right-2 sm:bottom-6 sm:right-4 lg:bottom-19 lg:right-6 xl:bottom-[-19] xl:right-[-37] z-[70]">
                <div className=" text-white px-8 sm:px-12 lg:px-10 xl:px-20 py-4 sm:py-5 lg:py-6 xl:py-4  shadow-2xl bg-[#5A3E2D] transition-all duration-300 cursor-pointer min-w-[180px] sm:min-w-[220px] lg:min-w-[280px] xl:min-w-[320px]">
                  <div className="flex flex-col items-center">
                    <span className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold mb-0.5 sm:mb-1 tracking-tight">realself.</span>
                    <span className="text-[10px] sm:text-xs lg:text-sm text-[#E8D5C4] underline hover:text-white transition-colors">
                      View Testimonial
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
