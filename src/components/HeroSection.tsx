import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Sparkles } from "lucide-react";

const HeroSection = () => {
  const scrollToRegistration = () => {
    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-glow-cyan/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-glow-magenta/20 rounded-full blur-[120px] animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-glow-gold/10 rounded-full blur-[100px] animate-pulse delay-500" />

      <div className="container relative z-10 px-4 py-20 text-center">
        {/* Badge */}
        <div className="animate-slide-up opacity-0 mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm font-medium text-primary">
            <Sparkles className="w-4 h-4" />
            GBU '26 Presents
          </span>
        </div>

        {/* Main Title */}
        <h1 className="animate-slide-up opacity-0 delay-100 font-display text-5xl md:text-7xl lg:text-8xl font-black mb-4 tracking-tight">
          <span className="gradient-text">VIVUGAM</span>
          <span className="text-foreground"> '26</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-slide-up opacity-0 delay-200 text-xl md:text-2xl lg:text-3xl font-display text-muted-foreground mb-8">
          State Level Student Carnival
        </p>

        {/* Event Details */}
        <div className="animate-slide-up opacity-0 delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 mb-12 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            <span className="text-lg">February 6 & 7, 2026</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground" />
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-secondary" />
            <span className="text-lg">Solamalai Knowledge Park, Madurai</span>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="animate-slide-up opacity-0 delay-400 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="hero" size="xl" onClick={scrollToRegistration}>
            Register Now
          </Button>
          <Button variant="hero-outline" size="xl" onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })}>
            View Events
          </Button>
        </div>

        {/* Stats */}
        <div className="animate-slide-up opacity-0 delay-500 mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: "2", label: "Days" },
            { value: "50+", label: "Events" },
            { value: "5000+", label: "Participants" },
            { value: "₹3L+", label: "Prize Pool" },
          ].map((stat, index) => (
            <div key={index} className="glass-card p-4 rounded-xl">
              <div className="text-2xl md:text-3xl font-display font-bold gradient-text-gold">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
