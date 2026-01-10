import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PricingSection from "@/components/PricingSection";
import EventsSection from "@/components/EventsSection";
import GallerySection from "@/components/GallerySection";
import WhyAttendSection from "@/components/WhyAttendSection";
import VenueSection from "@/components/VenueSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PricingSection />
      <EventsSection />
      <GallerySection />
      <WhyAttendSection />
      <VenueSection />
      <ContactSection />
      <Footer />
      <StickyMobileCTA />
      {/* Bottom padding for sticky CTA on mobile */}
      <div className="h-24 md:hidden" />
    </div>
  );
};

export default Index;
