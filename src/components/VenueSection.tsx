import { MapPin, Navigation, Building2, ParkingCircle, UtensilsCrossed, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";

const VenueSection = () => {
  const googleMapsLink =
    "https://www.google.com/maps/place/Solamalai+College+of+Engineering,+S.V.+Raja+Nagar,+Veerapanjan,+Madurai+-+625020,+Tamil+Nadu,+India";

  return (
    <section id="venue" className="py-16 md:py-20 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-64 md:w-96 h-64 md:h-96 bg-glow-gold/10 rounded-full blur-[120px] md:blur-[150px]" />

      <div className="container relative z-10 px-4">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="animate-slide-up opacity-0 font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-3 md:mb-4 tracking-wider">
            <span className="gradient-text">Venue</span>
          </h2>
          <p className="animate-slide-up opacity-0 delay-100 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-accent">
            Join us at the heart of engineering education in Madurai
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid gap-4 md:gap-8 lg:grid-cols-2 items-stretch">
          {/* Map */}
          <div className="animate-slide-up opacity-0 delay-200 glass-card p-2 rounded-xl md:rounded-2xl overflow-hidden h-[250px] md:h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.123456789!2d78.0196!3d9.9262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c5d4e5f6a7b8%3A0x9c0d1e2f3a4b5c6d!2sSolamalai+College+of+Engineering!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: "12px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Venue Map"
            />
          </div>

          {/* Venue details */}
          <ScrollReveal delay="300ms" animation="animate-slide-up">
            <div className="glass-card p-5 md:p-8 rounded-xl md:rounded-2xl h-full flex flex-col">
              <div className="flex items-start gap-3 md:gap-4 mb-4 md:mb-6">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 md:w-6 md:h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-1 md:mb-2 tracking-wide">
                    Solamalai College of Engineering
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground font-accent">
                    S.V. Raja Nagar, Veerapanjan,<br />
                    Madurai – 625020, Tamil Nadu, India
                  </p>
                </div>
              </div>

              <div className="space-y-2 md:space-y-3 mb-6 flex-grow">
                <div className="flex items-center gap-3 text-sm md:text-base text-muted-foreground font-accent">
                  <Building2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>Campus with modern facilities</span>
                </div>
                <div className="flex items-center gap-3 text-sm md:text-base text-muted-foreground font-accent">
                  <ParkingCircle className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span>Ample parking available</span>
                </div>
                <div className="flex items-center gap-3 text-sm md:text-base text-muted-foreground font-accent">
                  <UtensilsCrossed className="w-4 h-4 text-glow-gold flex-shrink-0" />
                  <span>Food court on premises</span>
                </div>
              </div>

              <Button
                variant="hero"
                size="lg"
                className="w-full font-accent"
                onClick={() => window.open(googleMapsLink, "_blank")}
              >
                <Navigation className="w-4 h-4 mr-2" />
                Get Directions
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;
