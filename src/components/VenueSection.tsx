import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const VenueSection = () => {
  const googleMapsLink = "https://www.google.com/maps/place/Solamalai+College+of+Engineering/@9.9262,78.0196,17z";

  return (
    <section id="venue" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-glow-gold/10 rounded-full blur-[150px]" />

      <div className="container relative z-10">
        <div className="text-center mb-12">
          <h2 className="animate-slide-up opacity-0 font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Venue</span>
          </h2>
          <p className="animate-slide-up opacity-0 delay-100 text-lg text-muted-foreground max-w-2xl mx-auto">
            Join us at the heart of education in Madurai
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <div className="animate-slide-up opacity-0 delay-200 glass-card p-2 rounded-2xl overflow-hidden h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.123456789!2d78.0196!3d9.9262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c5d4e5f6a7b8%3A0x9c0d1e2f3a4b5c6d!2sSolamalai%20College%20of%20Engineering!5e0!3m2!1sen!2sin!4v1234567890"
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
          <div className="animate-slide-up opacity-0 delay-300 space-y-6">
            <div className="glass-card p-8 rounded-2xl">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                    Solamalai Knowledge Park
                  </h3>
                  <p className="text-muted-foreground">
                    Solamalai Nagar, Veerapanjan<br />
                    Madurai - 625020<br />
                    Tamil Nadu, India
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span>Sprawling 50-acre campus with modern facilities</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  <span>State-of-the-art auditorium & open-air stage</span>
                </div>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-glow-gold" />
                  <span>Ample parking & food court available</span>
                </div>
              </div>

              <Button
                variant="hero"
                size="lg"
                className="w-full"
                onClick={() => window.open(googleMapsLink, "_blank")}
              >
                <Navigation className="w-4 h-4 mr-2" />
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;
