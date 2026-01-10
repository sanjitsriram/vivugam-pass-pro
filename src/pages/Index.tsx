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
import CountdownTimer from "@/components/CountdownTimer";
import GuestSection from "@/components/GuestSection"; // New Import

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />



      <GuestSection /> {/* New Section */}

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
