import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-6 md:py-8 border-t border-border mb-16 md:mb-0">
      <div className="container px-4">
        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-between md:gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-xl md:text-2xl font-bold gradient-text tracking-wider">VIVUGAM '26</span>
          </div>
          
          <div className="text-xs md:text-sm text-muted-foreground text-center font-accent">
            © 2026 VIVUGAM. All rights reserved.
          </div>
          
          <div className="flex items-center gap-1 text-xs md:text-sm text-muted-foreground font-accent">
            Made with <Heart className="w-3 h-3 md:w-4 md:h-4 text-secondary fill-secondary" /> by GBU Students
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
