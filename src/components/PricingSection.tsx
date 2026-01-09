import { Button } from "@/components/ui/button";
import { Check, Star, Crown, Zap } from "lucide-react";

const GOOGLE_FORM_BASE = "https://docs.google.com/forms/d/e/1FAIpQLSd_hDEdy-4XwfzV_QrjYSwvCl2VP_w4zVx-7XzlcBLm9gZbdw/viewform";

// Pre-filled form links with category selection
// Note: Replace 'entry.XXXXXXX' with the actual field ID from your Google Form
// To find the field ID: Open your form, prefill an answer, click "Get pre-filled link"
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
    <div
      className={`animate-scale-in opacity-0 ${delay} relative group`}
    >
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
          <span className="bg-gradient-to-r from-glow-gold to-amber-500 text-background px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider">
            Most Popular
          </span>
        </div>
      )}
      <div
        className={`relative glass-card p-8 rounded-2xl transition-all duration-500 hover:scale-105 ${borderClass} ${popular ? "border-2" : "border"} group-hover:${glowClass}`}
      >
        {/* Glow effect on hover */}
        <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${glowClass} blur-xl -z-10`} />

        {/* Icon */}
        <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto ${popular ? "bg-gradient-to-r from-glow-gold to-amber-500" : "bg-glass"}`}>
          {icon}
        </div>

        {/* Title */}
        <h3 className="font-display text-xl font-bold text-foreground mb-2 text-center">
          {title}
        </h3>

        {/* Price */}
        <div className="text-center mb-6">
          <span className="text-5xl font-display font-black gradient-text">₹{price}</span>
          <span className="text-muted-foreground ml-2">/person</span>
        </div>

        {/* Features */}
        <ul className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="w-3 h-3 text-primary" />
              </div>
              <span className="text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Button
          variant={buttonVariant}
          size="lg"
          className="w-full"
          onClick={() => window.open(formLink, "_blank")}
        >
          Register Now
        </Button>
      </div>
    </div>
  );
};

const PricingSection = () => {
  const pricingPlans: Omit<PricingCardProps, "delay">[] = [
    {
      title: "Basic Participation",
      price: 150,
      icon: <Zap className="w-8 h-8 text-primary" />,
      features: [
        "Access to Technical Events",
        "Access to Non-Technical Events",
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
      icon: <Star className="w-8 h-8 text-background" />,
      features: [
        "All Basic Participation Benefits",
        "DJ Night Access",
        "Priority Event Entry",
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
      icon: <Crown className="w-8 h-8 text-secondary" />,
      features: [
        "All Plus Pass Benefits",
        "Super Singer Concert",
        "VIP Seating",
        "Backstage Meet & Greet",
      ],
      glowClass: "glow-magenta",
      borderClass: "border-glass-border hover:border-secondary/50",
      buttonVariant: "hero",
      formLink: FORM_LINKS.pro,
    },
  ];

  return (
    <section id="registration" className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-glow-cyan/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-glow-magenta/10 rounded-full blur-[120px]" />

      <div className="container relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="animate-slide-up opacity-0 font-display text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Choose Your</span> Pass
          </h2>
          <p className="animate-slide-up opacity-0 delay-100 text-lg text-muted-foreground max-w-2xl mx-auto">
            Select the perfect pass for your VIVUGAM experience. All passes include access to exciting events and unforgettable memories.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={index}
              {...plan}
              delay={`delay-${(index + 1) * 100}`}
            />
          ))}
        </div>

        {/* Trust badges */}
        <div className="animate-slide-up opacity-0 delay-500 mt-16 flex flex-wrap items-center justify-center gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-primary" />
            <span>Secure Payment</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-primary" />
            <span>Instant Confirmation</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-primary" />
            <span>Easy Refunds</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
