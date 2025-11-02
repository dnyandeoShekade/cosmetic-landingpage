import Link from "next/link";

export default function Footer() {
  const facialRejuvenation = [
    "Facelift / Lower Facelift / Mini Facelift",
    "ACCUTite",
    "FACETite",
    "Morpheus8",
    "Blepharoplasty",
    "Rhinoplasty",
    "Brow Lift",
    "Dimple Creation",
    "Facial Implants",
    "Liposculpture",
    "Lip Augmentation / Reduction / Lift",
  ];

  const cosmeticBreastSurgery1 = [
    "Breast Augmentation",
    "Breast Reduction",
    "Breast Lift / With Implants",
    "Fat Transfer To The Breast",
    "Male Breast Reduction",
  ];

  const hairRestoration = [
    "Follicular Unit Extraction / FUT",
    "Medical Treatment For Hairloss",
  ];

  const cosmeticBreastSurgery2 = [
    "VASER Lipo",
    "BODYTite",
    "Morpheus Body",
    "VASER Hi-Def",
    "Tummy Tuck / Mini TT / Extended TT",
    "Brazillian Butt Lift",
    "Buttock Implants",
  ];

  const skinTightening = ["Morpheus8", "Forma", "HIFU"];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Plan Your Surgery", href: "/plan-surgery" },
    { name: "Contact Us", href: "/contact" },
  ];

  const aboutLinks = [
    { name: "The Doctors", href: "/doctors" },
    { name: "The Centre", href: "/centre" },
    { name: "Meet The Team", href: "/team" },
  ];

  return (
    <footer className="bg-[#F5EBE3] border-t border-[#E5D5C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12">
          {/* Services Section */}
          <div className="lg:col-span-3">
            <h3 className="text-[#2E211C] font-semibold text-base sm:text-lg mb-4 sm:mb-6 tracking-wide">
              SERVICES
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Facial Rejuvenation */}
              <div>
                <h4 className="text-[#2E211C] font-semibold text-sm sm:text-[15px] mb-2 sm:mb-3">
                  FACIAL REJUVENATION
                </h4>
                <ul className="space-y-1.5 sm:space-y-2">
                  {facialRejuvenation.map((item, index) => (
                    <li key={index}>
                      <Link
                        href="#"
                        className="text-[#6B5D4F] text-xs sm:text-[14px] hover:text-[#8B5E49] transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Cosmetic Breast Surgery & Hair Restoration */}
              <div>
                <h4 className="text-[#2E211C] font-semibold text-sm sm:text-[15px] mb-2 sm:mb-3">
                  COSMETIC BREAST SURGERY
                </h4>
                <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                  {cosmeticBreastSurgery1.map((item, index) => (
                    <li key={index}>
                      <Link
                        href="#"
                        className="text-[#6B5D4F] text-xs sm:text-[14px] hover:text-[#8B5E49] transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>

                <h4 className="text-[#2E211C] font-semibold text-sm sm:text-[15px] mb-2 sm:mb-3">
                  HAIR RESTORATION
                </h4>
                <ul className="space-y-1.5 sm:space-y-2">
                  {hairRestoration.map((item, index) => (
                    <li key={index}>
                      <Link
                        href="#"
                        className="text-[#6B5D4F] text-xs sm:text-[14px] hover:text-[#8B5E49] transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Body Contouring & Skin Tightening */}
              <div>
                <h4 className="text-[#2E211C] font-semibold text-sm sm:text-[15px] mb-2 sm:mb-3">
                  COSMETIC BREAST SURGERY
                </h4>
                <ul className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
                  {cosmeticBreastSurgery2.map((item, index) => (
                    <li key={index}>
                      <Link
                        href="#"
                        className="text-[#6B5D4F] text-xs sm:text-[14px] hover:text-[#8B5E49] transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>

                <h4 className="text-[#2E211C] font-semibold text-sm sm:text-[15px] mb-2 sm:mb-3">
                  SKIN TIGHTENING
                </h4>
                <ul className="space-y-1.5 sm:space-y-2">
                  {skinTightening.map((item, index) => (
                    <li key={index}>
                      <Link
                        href="#"
                        className="text-[#6B5D4F] text-xs sm:text-[14px] hover:text-[#8B5E49] transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* View All Link */}
            <div className="mt-6 sm:mt-8">
              <Link
                href="/services"
                className="inline-block text-[#2E211C] font-semibold text-sm sm:text-[15px] hover:text-[#8B5E49] transition-colors border-b-2 border-[#2E211C] hover:border-[#8B5E49]"
              >
                VIEW ALL
              </Link>
            </div>
          </div>

          {/* Quick Links & About Us Section */}
          <div>
            <h3 className="text-[#2E211C] font-semibold text-base sm:text-lg mb-4 sm:mb-6 tracking-wide">
              QUICK LINKS
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 mb-6 sm:mb-8">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-[#6B5D4F] text-xs sm:text-[14px] hover:text-[#8B5E49] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-[#2E211C] font-semibold text-base sm:text-lg mb-4 sm:mb-6 tracking-wide">
              ABOUT US
            </h3>
            <ul className="space-y-2 sm:space-y-2.5">
              {aboutLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-[#6B5D4F] text-xs sm:text-[14px] hover:text-[#8B5E49] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#E5D5C8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-[#6B5D4F] text-xs sm:text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Cosmetic Surgery. All rights
              reserved.
            </p>
            <div className="flex gap-4 sm:gap-6">
              <Link
                href="/privacy"
                className="text-[#6B5D4F] text-xs sm:text-sm hover:text-[#8B5E49] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-[#6B5D4F] text-xs sm:text-sm hover:text-[#8B5E49] transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
