import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display text-xl font-bold gradient-text">VIVUGAM '26</span>
          </div>
          
          <div className="text-sm text-muted-foreground text-center">
            © 2026 VIVUGAM. All rights reserved.
          </div>
          
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with <Heart className="w-4 h-4 text-secondary fill-secondary" /> by GBU Students
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
