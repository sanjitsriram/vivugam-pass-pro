import { Code, Gamepad2, Music, Mic2, TrendingUp, Users } from "lucide-react";

interface EventCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  colorClass: string;
  delay: string;
}

const EventCard = ({ icon, title, description, colorClass, delay }: EventCardProps) => {
  return (
    <div
      className={`animate-slide-up opacity-0 ${delay} glass-card p-4 md:p-6 rounded-xl md:rounded-2xl group hover:scale-[1.02] md:hover:scale-105 transition-all duration-300 cursor-pointer`}
    >
      <div className="flex items-start gap-4 md:flex-col">
        <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClass} group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div>
          <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-1 md:mb-2 group-hover:text-primary transition-colors tracking-wide">
            {title}
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground font-accent leading-relaxed">{description}</p>
        </div>
      </div>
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
    },
    {
      icon: <Gamepad2 className="w-6 h-6 md:w-7 md:h-7 text-glow-magenta" />,
      title: "Non-Technical",
      description: "Creative challenges, treasure hunts, photography & gaming competitions.",
      colorClass: "bg-glow-magenta/20",
    },
    {
      icon: <Music className="w-6 h-6 md:w-7 md:h-7 text-glow-gold" />,
      title: "DJ Night",
      description: "Electrifying night with top DJs spinning the hottest tracks!",
      colorClass: "bg-glow-gold/20",
    },
    {
      icon: <Mic2 className="w-6 h-6 md:w-7 md:h-7 text-secondary" />,
      title: "Super Singer",
      description: "Live performances by celebrity singers. Musical magic awaits!",
      colorClass: "bg-secondary/20",
    },
    {
      icon: <TrendingUp className="w-6 h-6 md:w-7 md:h-7 text-green-400" />,
      title: "Rise and Fall",
      description: "Ultimate strategy game where fortunes change in seconds!",
      colorClass: "bg-green-400/20",
    },
    {
      icon: <Users className="w-6 h-6 md:w-7 md:h-7 text-orange-400" />,
      title: "Cultural Shows",
      description: "Traditional dances, fashion shows & spectacular performances.",
      colorClass: "bg-orange-400/20",
    },
  ];

  return (
    <section id="events" className="py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 md:w-96 h-64 md:h-96 bg-glow-cyan/5 rounded-full blur-[120px] md:blur-[150px]" />

      <div className="container relative z-10 px-4">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="animate-slide-up opacity-0 font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-3 md:mb-4 tracking-wider">
            Event <span className="gradient-text">Highlights</span>
          </h2>
          <p className="animate-slide-up opacity-0 delay-100 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-accent">
            Two days packed with excitement, learning & entertainment!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 max-w-5xl mx-auto">
          {events.map((event, index) => (
            <EventCard
              key={index}
              {...event}
              delay={`delay-${(index + 1) * 100}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
