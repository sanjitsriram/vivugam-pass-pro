import { Award, Rocket, Users2, Trophy, Lightbulb, HeartHandshake } from "lucide-react";

const WhyAttendSection = () => {
  const reasons = [
    {
      icon: <Rocket className="w-8 h-8" />,
      title: "Career Launch",
      description: "Connect with industry leaders and gain exposure that kickstarts your professional journey.",
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "Win Big",
      description: "Compete for prizes worth ₹3 Lakhs+ across technical and non-technical events.",
    },
    {
      icon: <Users2 className="w-8 h-8" />,
      title: "Network",
      description: "Meet 5000+ students from across Tamil Nadu and build lasting professional connections.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Certificates",
      description: "Earn recognized participation certificates to boost your resume and portfolio.",
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Learn & Grow",
      description: "Attend workshops and seminars conducted by industry experts and renowned speakers.",
    },
    {
      icon: <HeartHandshake className="w-8 h-8" />,
      title: "Memories",
      description: "Create unforgettable moments with DJ night, concerts, and cultural extravaganza.",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="container relative z-10">
        <div className="text-center mb-16">
          <h2 className="animate-slide-up opacity-0 font-display text-4xl md:text-5xl font-bold mb-4">
            Why <span className="gradient-text-gold">Attend?</span>
          </h2>
          <p className="animate-slide-up opacity-0 delay-100 text-lg text-muted-foreground max-w-2xl mx-auto">
            VIVUGAM '26 is more than just an event – it's an experience that transforms students into leaders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className={`animate-slide-up opacity-0 delay-${(index + 1) * 100} flex gap-4 p-6 glass-card rounded-xl group hover:border-primary/30 transition-all duration-300`}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                {reason.icon}
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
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
