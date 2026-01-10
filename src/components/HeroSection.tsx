import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Sparkles, Ticket, ChevronDown } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";


const HeroSection = () => {
  const scrollToRegistration = () => {
    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-glow-cyan/20 rounded-full blur-[100px] md:blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-glow-magenta/20 rounded-full blur-[100px] md:blur-[120px] animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 md:w-64 h-48 md:h-64 bg-glow-gold/10 rounded-full blur-[80px] md:blur-[100px] animate-pulse delay-500" />

      <div className="container relative z-10 px-4 py-16 md:py-20 text-center">
        {/* Badge */}
        <div className="animate-slide-up opacity-0 mb-4 md:mb-6">
          {/* <span className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full glass-card text-xs md:text-sm font-accent font-medium text-primary">
            <Sparkles className="w-3 h-3 md:w-4 md:h-4" />
            GBU '26 Presents
          </span> */}
        </div>

        {/* Main Title */}
        <h1 className="animate-fade-in-up opacity-0 delay-100 font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black mb-2 md:mb-4 tracking-wider">
          <span className="gradient-text drop-shadow-2xl">VIVUGAM</span>
          <span className="text-foreground"> '26</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-slide-up opacity-0 delay-200 text-lg sm:text-xl md:text-2xl lg:text-3xl font-accent font-medium text-muted-foreground mb-6 md:mb-8 tracking-wide">
          State Level Student Carnival
        </p>

        {/* Event Details - Mobile Optimized */}
        <div className="animate-slide-up opacity-0 delay-300 flex flex-col items-center gap-3 md:flex-row md:justify-center md:gap-8 mb-8 md:mb-12">
          <div className="flex items-center gap-2 glass-card px-4 py-2 rounded-full">
            <Calendar className="w-4 h-4 md:w-5 md:h-5 text-primary" />
            <span className="text-sm md:text-lg font-accent font-medium">Feb 6 & 7, 2026</span>
          </div>
          <div className="flex items-center gap-2 glass-card px-4 py-2 rounded-full">
            <MapPin className="w-4 h-4 md:w-5 md:h-5 text-secondary" />
            <span className="text-sm md:text-lg font-accent font-medium">Madurai</span>
          </div>
        </div>



        {/* Countdown Timer */}
        <div className="animate-scale-in opacity-0 delay-350 mb-8 md:mb-10">
          <p className="text-xs sm:text-sm font-accent text-muted-foreground mb-3 uppercase tracking-widest">Event Starts In</p>
          <CountdownTimer />
        </div>

        {/* CTA Buttons - Mobile Optimized */}
        <div className="animate-fade-in-up opacity-0 delay-400 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4 px-4 sm:px-0">
          <Button variant="hero" size="xl" onClick={scrollToRegistration} className="w-full sm:w-auto text-base md:text-lg group">
            <Ticket className="w-4 h-4 md:w-5 md:h-5 mr-2 group-hover:animate-bounce" />
            Get Your Pass
          </Button>
          <Button variant="hero-outline" size="xl" onClick={() => document.getElementById("events")?.scrollIntoView({ behavior: "smooth" })} className="w-full sm:w-auto text-base md:text-lg">
            Explore Events
          </Button>
        </div>

        {/* Stats - Mobile Grid */}
        <div className="animate-slide-up opacity-0 delay-500 mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 max-w-3xl mx-auto px-2">
          {[
            { value: "2", label: "Days" },
            { value: "50+", label: "Events" },
            { value: "5000+", label: "Participants" },
            { value: "₹3L+", label: "Prizes" },
          ].map((stat, index) => (
            <div key={index} className="glass-card p-3 md:p-4 rounded-xl hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl md:text-4xl font-display font-bold gradient-text-gold tracking-wider">{stat.value}</div>
              <div className="text-xs md:text-sm font-accent text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs font-accent hidden md:block">Scroll</span>
          <ChevronDown className="w-5 h-5 md:w-6 md:h-6" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
