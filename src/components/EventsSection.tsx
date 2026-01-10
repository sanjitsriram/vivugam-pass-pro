import { Code, Gamepad2, Music, Mic2, Bike, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ScrollReveal from "./ScrollReveal";

interface EventCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  colorClass: string;
  delay: string;
  link: string;
}

const EventCard = ({ icon, title, description, colorClass, delay, link }: EventCardProps) => {
  return (
    <div
      className={`glass-card p-4 md:p-6 rounded-xl md:rounded-2xl group hover:scale-[1.02] md:hover:scale-105 transition-all duration-300 flex flex-col justify-between h-full`}
    >
      <div className="flex items-start gap-4 md:flex-col mb-4">
        <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass} group-hover:scale-110 transition-transform animate-float`}>
          {icon}
        </div>
        <div>
          <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-1 md:mb-2 group-hover:text-primary transition-colors tracking-wide">
            {title}
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground font-accent leading-relaxed">{description}</p>
        </div>
      </div>

      <Link to={link} className="mt-auto">
        <Button variant="ghost" className="w-full justify-between group/btn hover:bg-primary/10 hover:text-primary">
          View More
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
        </Button>
      </Link>
    </div>
  );
};

const EventsSection = () => {
  const events = [
    {
      icon: <Code className="w-6 h-6 md:w-7 md:h-7 text-primary" />,
      title: "Technical Events",
      description: "Coding, hackathons, quizzes, paper presentations & project exhibitions.",
      colorClass: "bg-primary/20",
      link: "/events/technical"
    },
    {
      icon: <Gamepad2 className="w-6 h-6 md:w-7 md:h-7 text-glow-magenta" />,
      title: "Non-Technical",
      description: "Creative challenges, treasure hunts, photography & gaming competitions.",
      colorClass: "bg-glow-magenta/20",
      link: "/events/non-technical"
    },
    {
      icon: <Music className="w-6 h-6 md:w-7 md:h-7 text-glow-gold" />,
      title: "DJ Night",
      description: "Electrifying night with top DJs spinning the hottest tracks!",
      colorClass: "bg-glow-gold/20",
      link: "/events/gallery"
    },
    {
      icon: <Mic2 className="w-6 h-6 md:w-7 md:h-7 text-secondary" />,
      title: "Super Singer",
      description: "Live performances by celebrity singers. Musical magic awaits!",
      colorClass: "bg-secondary/20",
      link: "/events/gallery"
    },
    {
      icon: <Bike className="w-6 h-6 md:w-7 md:h-7 text-red-400" />,
      title: "Bike Stunt",
      description: "High-speed stunt racing where balance, timing, and courage decide everything.",
      colorClass: "bg-red-400/20",
      link: "/events/gallery"
    },
    {
      icon: <Users className="w-6 h-6 md:w-7 md:h-7 text-orange-400" />,
      title: "Cultural Shows",
      description: "Traditional dances, fashion shows & spectacular performances.",
      colorClass: "bg-orange-400/20",
      link: "/events/gallery"
    },
  ];

  return (
    <section id="events" className="py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-96 h-64 md:h-96 bg-glow-cyan/5 rounded-full blur-[120px] md:blur-[150px]" />

      <div className="container relative z-10 px-4">
        <div className="text-center mb-10 md:mb-16">
          <ScrollReveal>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-3 md:mb-4 tracking-wider">
              Event <span className="gradient-text animate-pulse-glow">Highlights</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay="100ms">
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-accent">
              Two days packed with excitement, learning & entertainment!
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 max-w-5xl mx-auto">
          {events.map((event, index) => (
            <ScrollReveal key={index} delay={`${(index % 3) * 100}ms`} className="h-full">
              <EventCard
                {...event}
                delay="0ms" // Internal delay handled by ScrollReveal
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
