// import Navbar from "@/components/common/Navbar";
// import Hero from "@/components/homepage/Hero";
import HeroNew from "@/components/homepage/HeroNew";
import ContactSection from "@/components/homepage/ContactSection";
import UspsSection from "@/components/homepage/UspsSection";
import BestVersionSection from "@/components/homepage/BestVersionSection";
import AppointmentSection from "@/components/homepage/AppointmentSection";
import Footer from "@/components/common/Footer";
import OurSpecialistDoctors from "@/components/homepage/Doctors";
import WhyCCRS from "@/components/homepage/WhyCCRS";
// import ReviewsSection from "@/components/homepage/reviewsSection";
import InsightsSection from "@/components/homepage/InsightsSection";
import HeroCategories from "@/components/homepage/HeroCategories";
import UspsNew from "@/components/homepage/UspsNew";
import TestimonialHero from "@/components/homepage/TestimonialHero";
// import Doctors from "@/components/homepage/Doctors";sk-ws-01-S_0S8fldCMOMImCjDJS5wy3Q8chiCLksRvZ3W3aupZHfKGblBFybAxNjpIer3cUUTKEEWjqNdOkmSMF8emo58VFPh0SAMA dont change it ui just conver it next js this newe another component and and import it 

export default function Home() {
  return (
    <div>
      {/* <Navbar /> */}
      <HeroNew />
      <HeroCategories />
      {/* <UspsSection /> */}
      {/* <UspsNew/> */}
      <UspsSection />
      {/* <Doctors/> */}
      <BestVersionSection />

      <OurSpecialistDoctors />

      <WhyCCRS />
      {/* <ReviewsSection /> */}
      <TestimonialHero />
      <InsightsSection />

      <ContactSection />
      <AppointmentSection />
      <Footer />
    </div>
  );
}
