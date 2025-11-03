import Hero from "@/components/homepage/Hero";
import HeroCategories from "@/components/homepage/HeroCategories";
import UspsSection from "@/components/homepage/UspsSection";
import BestVersionSection from "@/components/homepage/BestVersionSection";
import OurSpecialistDoctors from "@/components/homepage/Doctors";
import WhyCCRS from "@/components/homepage/WhyCCRS";
import TestimonialHero from "@/components/homepage/TestimonialHero";
import InsightsSection from "@/components/homepage/InsightsSection";
import ContactSection from "@/components/homepage/ContactSection";
import AppointmentSection from "@/components/homepage/AppointmentSection";
import Footer from "@/components/common/Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <HeroCategories />
      <UspsSection />
      <BestVersionSection />
      <OurSpecialistDoctors />
      <WhyCCRS />
      <TestimonialHero />
      <InsightsSection />
      <ContactSection />
      <AppointmentSection />
      <Footer />
    </div>
  );
}
