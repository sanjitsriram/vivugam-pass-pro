import { Button } from "@/components/ui/button";
import { Check, Star, Crown, Zap, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const GOOGLE_FORM_BASE = "https://docs.google.com/forms/d/e/1FAIpQLSd_hDEdy-4XwfzV_QrjYSwvCl2VP_w4zVx-7XzlcBLm9gZbdw/viewform";

const FORM_LINKS = {
  basic: `${GOOGLE_FORM_BASE}?usp=pp_url`,
  plus: `${GOOGLE_FORM_BASE}?usp=pp_url`,
  pro: `${GOOGLE_FORM_BASE}?usp=pp_url`,
};

interface PricingCardProps {
  title: string;
  price: number;
  icon: React.ReactNode;
  features: string[];
  popular?: boolean;
  glowClass: string;
  borderClass: string;
  buttonVariant: "hero" | "gold" | "hero-outline";
  formLink: string;
  delay: string;
}

const PricingCard = ({
  title,
  price,
  icon,
  features,
  popular,
  glowClass,
  borderClass,
  buttonVariant,
  formLink,
  delay,
}: PricingCardProps) => {
  return (
    <div className={`relative group h-full`}>
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
          <span className="bg-gradient-to-r from-glow-gold to-amber-500 text-background px-3 md:px-4 py-1 rounded-full text-xs md:text-sm font-accent font-bold uppercase tracking-wider whitespace-nowrap">
            🔥 Best Value
          </span>
        </div>
      )}
      <div
        className={`relative glass-card p-5 md:p-8 rounded-2xl md:rounded-3xl transition-all duration-500 hover:scale-[1.02] md:hover:scale-105 ${borderClass} ${popular ? "border-2 scale-[1.02] md:scale-105" : "border"} group-hover:${glowClass}`}
      >
        <div className={`absolute inset-0 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${glowClass} blur-xl -z-10`} />

        {/* Icon & Title Row for Mobile */}
        <div className="flex items-center gap-4 md:flex-col md:items-center mb-4 md:mb-6">
          <div className={`w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center ${popular ? "bg-gradient-to-r from-glow-gold to-amber-500" : "bg-glass"}`}>
            {icon}
          </div>
          <div className="md:text-center">
            <h3 className="font-display text-xl md:text-2xl font-bold text-foreground tracking-wide">
              {title}
            </h3>
            <div className="md:hidden">
              <span className="text-3xl font-display font-black gradient-text tracking-wider">₹{price}</span>
            </div>
          </div>
        </div>

        {/* Price - Desktop */}
        <div className="hidden md:block text-center mb-6">
          <span className="text-5xl font-display font-black gradient-text tracking-wider">₹{price}</span>
          <span className="text-muted-foreground font-accent ml-2">/person</span>
        </div>

        {/* Features */}
        <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2 md:gap-3">
              <div className="w-4 h-4 md:w-5 md:h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-2.5 h-2.5 md:w-3 md:h-3 text-primary" />
              </div>
              <span className="text-sm md:text-base text-muted-foreground font-accent">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Button
          variant={buttonVariant}
          size="lg"
          className="w-full font-accent group/btn"
          onClick={() => window.open(formLink, "_blank")}
        >
          Register Now
          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
};

const PricingSection = () => {
  const pricingPlans: Omit<PricingCardProps, "delay">[] = [
    {
      title: "Basic Pass",
      price: 150,
      icon: <Zap className="w-6 h-6 md:w-8 md:h-8 text-primary" />,
      features: [
        "Technical Events Access",
        "Non-Technical Events",
        "Participation Certificate",
        "Event Kit & Goodies",
      ],
      glowClass: "glow-cyan",
      borderClass: "border-glass-border hover:border-primary/50",
      buttonVariant: "hero-outline",
      formLink: FORM_LINKS.basic,
    },
    {
      title: "Plus Pass",
      price: 300,
      icon: <Star className="w-6 h-6 md:w-8 md:h-8 text-background" />,
      features: [
        "All Basic Benefits",
        "A Day Night Access",
        "ALL Department Event Entry",
        "Exclusive Merchandise",
      ],
      popular: true,
      glowClass: "glow-gold",
      borderClass: "border-glow-gold",
      buttonVariant: "gold",
      formLink: FORM_LINKS.plus,
    },
    {
      title: "Pro Pass",
      price: 400,
      icon: <Crown className="w-6 h-6 md:w-8 md:h-8 text-secondary" />,
      features: [
        "All Plus Benefits",
        "DJ Night Access",
        "Super Singer Concert",
        "All Department Event Entry",

      ],
      glowClass: "glow-magenta",
      borderClass: "border-glass-border hover:border-secondary/50",
      buttonVariant: "hero",
      formLink: FORM_LINKS.pro,
    },
  ];

  return (
    <section id="registration" className="py-16 md:py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-48 md:w-72 h-48 md:h-72 bg-glow-cyan/10 rounded-full blur-[100px] md:blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-48 md:w-72 h-48 md:h-72 bg-glow-magenta/10 rounded-full blur-[100px] md:blur-[120px]" />

      <div className="container relative z-10 px-4">
        <div className="text-center mb-10 md:mb-16">
          <ScrollReveal>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-3 md:mb-4 tracking-wider">
              <span className="gradient-text">Choose Your</span> Pass
            </h2>
          </ScrollReveal>
          <ScrollReveal delay="100ms">
            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-accent">
              Select the perfect pass for your VIVUGAM experience
            </p>
          </ScrollReveal>
        </div>

        <div className="grid gap-4 md:gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <ScrollReveal key={index} delay={`${(index + 1) * 100}ms`} className="h-full">
              <PricingCard
                {...plan}
                delay="0ms" // Internal delay handled by ScrollReveal
              />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay="300ms">
          <div className="mt-10 md:mt-16 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-muted-foreground font-accent text-sm">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              <span>Instant Confirmation</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              <span>Easy Refunds</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default PricingSection;
