"use client";

import Image from "next/image";

export default function ContactSection() {
  return (
    <section className="relative overflow-hidden min-h-screen">
      {/* Background texture/gradient */}
      <div className="absolute inset-0">
        <Image
          src="/contact/bg7.png"
          alt="background"
          fill
          className="object-cover object-top"
          priority
        />
      </div>

      <div className="relative min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
          {/* Left side - Girl Image with Circle */}
          <div className="relative hidden lg:flex justify-center items-center">
            {/* Circle background */}
            <div className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px]">
              <Image
                src="/contact/circle-contact.png"
                alt="circle"
                fill
                className="object-contain opacity-95"
                priority
              />
            </div>

            {/* Girl image — full component height */}
            <div className="relative w-full h-full">
              <Image
                src="/contact/girl_contact.png"
                alt="model"
                fill
                className="relative z-20 object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </div>

          {/* Right side - Contact Form */}
          <div className="relative flex items-center mt-19 justify-center px-4 sm:px-6 lg:px-16 py-12 sm:py-16 lg:py-24">
            <div className="w-full max-w-lg">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light text-white mb-2 sm:mb-4">
                Connect with Us for
              </h2>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-light text-white mb-4 sm:mb-6">
                Personalized Solutions
              </h3>
              <p className="text-white/90 mb-6 sm:mb-8 text-xs sm:text-sm lg:text-base">
                Ready to take the next step? Our team is here to provide personalized
                advice & expert care tailored to your needs.
              </p>

              <form className="space-y-4 sm:space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <FormField label="First Name" placeholder="Jessica" />
                  <FormField label="Last Name" placeholder="Johnson" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <FormField label="Email" placeholder="jessica@gmail.com" type="email" />
                  <FormField label="Phone" placeholder="+1 (222) 000-000" />
                </div>
                <div>
                  <Label>Message</Label>
                  <textarea
                    rows={4}
                    placeholder="Type your message here!"
                    className="mt-1 w-full bg-white/70 text-[#2e211c] placeholder:text-[#6b5d4f] border border-white/60 focus:border-[#d4a054] focus:ring-2 focus:ring-[#d4a054]/30 outline-none px-3 sm:px-4 py-2 sm:py-3 resize-none text-sm"
                  />
                </div>
                <button
                  type="button"
                  className="w-full px-6 sm:px-8 py-2.5 sm:py-3 border border-white/70 text-white tracking-wide hover:bg-white/10 transition-colors uppercase text-xs sm:text-sm"
                >
                  BOOK AN APPOINTMENT
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Label({ children }) {
  return (
    <label className="text-xs uppercase tracking-wide text-white/80">{children}</label>
  );
}

function FormField({ label, placeholder, type = "text" }) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1 w-full bg-white/70 text-[#2e211c] placeholder:text-[#6b5d4f] border border-white/60 focus:border-[#d4a054] focus:ring-2 focus:ring-[#d4a054]/30 outline-none px-3 sm:px-4 py-2 sm:py-3 text-sm"
      />
    </div>
  );
}


