import { Button } from "@/components/ui/button";

const StickyMobileCTA = () => {
  const scrollToRegistration = () => {
    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden z-50 p-4 glass-card border-t border-glass-border">
      <Button
        variant="hero"
        size="xl"
        className="w-full pulse-glow"
        onClick={scrollToRegistration}
      >
        Register Now – Starting ₹150
      </Button>
    </div>
  );
};

export default StickyMobileCTA;
