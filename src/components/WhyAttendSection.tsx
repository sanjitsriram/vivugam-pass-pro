import { Award, Rocket, Users2, Trophy, Lightbulb, HeartHandshake } from "lucide-react";

const WhyAttendSection = () => {
  const reasons = [
    {
      icon: <Rocket className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Career Launch",
      description: "Connect with industry leaders and gain exposure that kickstarts your professional journey.",
    },
    {
      icon: <Trophy className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Win Big",
      description: "Compete for prizes worth ₹3 Lakhs+ across technical and non-technical events.",
    },
    {
      icon: <Users2 className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Network",
      description: "Meet 5000+ students from across Tamil Nadu and build lasting professional connections.",
    },
    {
      icon: <Award className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Certificates",
      description: "Earn recognized participation certificates to boost your resume and portfolio.",
    },
    {
      icon: <Lightbulb className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Learn & Grow",
      description: "Attend workshops and seminars conducted by industry experts and renowned speakers.",
    },
    {
      icon: <HeartHandshake className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Memories",
      description: "Create unforgettable moments with DJ night, concerts, and cultural extravaganza.",
    },
  ];

  return (
    <section className="py-16 md:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="container relative z-10 px-4">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="animate-slide-up opacity-0 font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-3 md:mb-4 tracking-wider">
            Why <span className="gradient-text-gold">Attend?</span>
          </h2>
          <p className="animate-slide-up opacity-0 delay-100 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-accent">
            VIVUGAM '26 is more than an event – it's a transformative experience
          </p>
        </div>

        <div className="grid gap-3 md:gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`animate-slide-up opacity-0 delay-${(index + 1) * 100} flex gap-3 md:gap-4 p-4 md:p-6 glass-card rounded-xl group hover:border-primary/30 transition-all duration-300`}
            >
              <div className="flex-shrink-0 w-10 h-10 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                {reason.icon}
              </div>
              <div>
                <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-1 md:mb-2 tracking-wide">
                  {reason.title}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground font-accent leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyAttendSection;
