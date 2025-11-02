'use client';

import Image from 'next/image';

const avatars = [
  '/review/users-1.png',
  '/review/users-2.png',
  '/review/users-3.png',
  '/review/users-4.png',
];

export default function ReviewsSection() {
  return (
    <section className="relative overflow-hidden bg-[#D97F70] h-screen flex items-center">
      {/* Top decorative brush texture */}
      <div className="absolute top-0 left-0 right-0 w-full h-[80px] md:h-[100px] pointer-events-none z-0">
        <Image
          src="/review/bg5-cut.png"
          alt=""
          fill
          className="object-cover object-bottom"
          unoptimized
        />
      </div>

      {/* Bottom decorative brush texture */}
      <div className="absolute bottom-0 left-0 right-0 w-full h-[80px] md:h-[100px] pointer-events-none z-0">
        <Image
          src="/review/bg5-cut2.png"
          alt=""
          fill
          className="object-cover object-top"
          unoptimized
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 lg:px-2 py-8 lg:py-1  relative z-10 w-full">
        <div className="relative grid grid-cols-1   lg:grid-cols-2 gap-8 lg:gap-7 items-center">
          {/* LEFT: content card */}
          <div className="z-20">
            <h2 className="text-white text-2xl lg:text-3xl xl:text-4xl font-serif font-semibold mb-2">
              See what our clients say!
            </h2>
            <p className="text-white/90 text-xs md:text-sm max-w-xl mb-4">
              Hear directly from those who have experienced our services firsthand. Our clients' stories and
              reviews reflect the exceptional care.
            </p>

            <div className="mt-0 relative w-full  max-w-[820px] lg:max-w-[900px]">
              {/* the beige rounded card */}
              <div className="relative bg-[#F5E8E0] border  p-4 lg:p-8 rounded-tl-[100px] shadow-2xl">
                {/* VIDEO THUMB */}
                <div className="relative  overflow-hidden ">
                  <button
                    type="button"
                    className="relative w-full aspect-[16/10] flex items-center justify-center"
                    onClick={() => {
                      alert('Play video / open modal');
                    }}
                  >
                    <Image
                      src="/review/video.png"
                      alt="video thumbnail"
                      fill
                      className="object-cover rounded-tl-[90px]"
                    />

                    {/* play button */}
                    <span className="relative z-10 inline-flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full bg-white shadow-xl hover:scale-110 transition-transform">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M8 5v14l11-7z" fill="#D98B7F" />
                      </svg>
                    </span>
                  </button>
                </div>

                {/* Review text + heading */}
                <div className="mt-4">
                  <h3 className="text-lg lg:text-xl xl:text-2xl font-serif font-bold text-gray-900 mb-2">
                    Rhinoplasty Journey
                  </h3>
                  <p className="mt-1 text-xs md:text-sm text-gray-700 leading-relaxed mb-3">
                    Undergoing rhinoplasty was a life-changing experience for me. The procedure was smooth, and the results exceeded my expectations
                  </p>

                  <p className="mt-2 text-xs md:text-sm font-semibold text-gray-900 mb-4">
                    – Michael Steven
                  </p>
                </div>

                {/* avatars */}
                <div className="mt-4 flex items-center -space-x-2">
                  {avatars.map((a, i) => (
                    <div
                      key={i}
                      className="relative w-8 h-8 md:w-10 md:h-10 rounded-full ring-2 ring-white overflow-hidden"
                    >
                      <Image src={a} alt={`avatar-${i}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: hero hand image with badge */}
          <div className="relative w-full h-[500px] sm:h-[550px] md:h-[600px] lg:h-[650px] xl:h-[700px] flex items-stretch justify-center lg:justify-end">
            {/* Right image - Full height extending beyond top */}
            <div className="absolute -top-24 sm:-top-32 md:-top-40 lg:-top-48 xl:-top-56 right-0 z-[60] w-full max-w-[450px] sm:max-w-[520px] md:max-w-[600px] lg:max-w-[680px] xl:max-w-[750px] h-[800px] sm:h-[920px] md:h-[1040px] lg:h-[1160px] xl:h-[1280px]">
              <Image
                src="/review/hand-1.png"
                alt="hand with flowers"
                fill
                className="object-cover object-center"
                priority
              />
            </div>

            {/* RealSelf badge */}
            <div className="absolute bottom-8 right-2 md:bottom-12 md:right-4 lg:bottom-16 lg:right-6 z-40">
              <div className="bg-[#6B4E3D] px-4 py-2 md:px-6 md:py-3 lg:px-8 lg:py-4 rounded-[14px] md:rounded-[18px] shadow-2xl">
                <div className="text-white text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold mb-0.5 tracking-tight">realself.</div>
                <a className="text-[10px] md:text-xs lg:text-sm text-[#E8D5C4] font-medium underline underline-offset-2 hover:text-white transition block" href="#">
                  View Testimonial
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
