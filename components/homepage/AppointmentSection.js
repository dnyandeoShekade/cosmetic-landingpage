"use client";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";

export default function AppointmentSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/apointment/footer.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        {/* Semi-transparent brown overlay */}
        <div className="absolute inset-0 bg-[#875942] mix-blend-multiply"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
          {/* Left side - Text content */}
          <div className="flex-1 text-center lg:text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight mb-4">
              Schedule Your Consultation Today
            </h2>
            <p className="text-white/90 text-base sm:text-lg max-w-2xl">
              Take the first step toward achieving your aesthetic goals by scheduling a consultation with our expert team.
            </p>
          </div>

          {/* Right side - CTA Button */}
          <div className="flex-shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-[#8B6F5C] font-semibold text-lg rounded-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              Call To Schedule Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
