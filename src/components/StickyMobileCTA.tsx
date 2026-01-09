import { Button } from "@/components/ui/button";
import { Ticket } from "lucide-react";

const StickyMobileCTA = () => {
  const scrollToRegistration = () => {
    document.getElementById("registration")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 md:hidden z-50 p-3 glass-card border-t border-glass-border safe-area-inset-bottom">
      <Button
        variant="hero"
        size="lg"
        className="w-full pulse-glow font-accent text-sm font-semibold"
        onClick={scrollToRegistration}
      >
        <Ticket className="w-4 h-4 mr-2" />
        Get Pass – From ₹150
      </Button>
    </div>
  );
};

export default StickyMobileCTA;
