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
      className={`animate-slide-up opacity-0 ${delay} glass-card p-6 rounded-2xl group hover:scale-105 transition-all duration-300 cursor-pointer`}
    >
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${colorClass}`}>
        {icon}
      </div>
      <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
};

const EventsSection = () => {
  const events = [
    {
      icon: <Code className="w-7 h-7 text-primary" />,
      title: "Technical Events",
      description: "Coding competitions, hackathons, technical quizzes, paper presentations, and project exhibitions.",
      colorClass: "bg-primary/20",
    },
    {
      icon: <Gamepad2 className="w-7 h-7 text-glow-magenta" />,
      title: "Non-Technical Events",
      description: "Creative challenges, treasure hunts, photography contests, and fun-filled gaming competitions.",
      colorClass: "bg-glow-magenta/20",
    },
    {
      icon: <Music className="w-7 h-7 text-glow-gold" />,
      title: "DJ Night",
      description: "Experience an electrifying night with top DJs spinning the hottest tracks. Dance the night away!",
      colorClass: "bg-glow-gold/20",
    },
    {
      icon: <Mic2 className="w-7 h-7 text-secondary" />,
      title: "Super Singer Concert",
      description: "Live performances by celebrity singers. An unforgettable musical extravaganza awaits you.",
      colorClass: "bg-secondary/20",
    },
    {
      icon: <TrendingUp className="w-7 h-7 text-green-400" />,
      title: "Rise and Fall",
      description: "The ultimate strategy game where fortunes change in seconds. Test your wit and timing!",
      colorClass: "bg-green-400/20",
    },
    {
      icon: <Users className="w-7 h-7 text-orange-400" />,
      title: "Cultural Shows",
      description: "Traditional dances, fashion shows, drama performances, and spectacular cultural displays.",
      colorClass: "bg-orange-400/20",
    },
  ];

  return (
    <section id="events" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-glow-cyan/5 rounded-full blur-[150px]" />

      <div className="container relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="animate-slide-up opacity-0 font-display text-4xl md:text-5xl font-bold mb-4">
            Event <span className="gradient-text">Highlights</span>
          </h2>
          <p className="animate-slide-up opacity-0 delay-100 text-lg text-muted-foreground max-w-2xl mx-auto">
            Two days packed with excitement, learning, and entertainment. Something for everyone!
          </p>
        </div>

        {/* Event grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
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
