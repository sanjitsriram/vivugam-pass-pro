import { Phone, MessageCircle, Mail, Instagram, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  const contacts = [
    {
      name: "Student Coordinator",
      phone: "+91 98765 43210",
      whatsapp: "919876543210",
    },
    {
      name: "Event Manager",
      phone: "+91 98765 43211",
      whatsapp: "919876543211",
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-20 relative overflow-hidden pb-24 md:pb-20">
      <div className="absolute inset-0 bg-gradient-to-t from-muted/30 to-background" />
      <div className="absolute top-1/2 right-0 w-48 md:w-72 h-48 md:h-72 bg-glow-magenta/10 rounded-full blur-[100px] md:blur-[120px]" />

      <div className="container relative z-10 px-4">
        <div className="text-center mb-10 md:mb-12">
          <h2 className="animate-slide-up opacity-0 font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-3 md:mb-4 tracking-wider">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="animate-slide-up opacity-0 delay-100 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-accent">
            Have questions? We're here to help!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact cards */}
          <div className="grid gap-3 md:gap-6 sm:grid-cols-2 mb-6 md:mb-12">
            {contacts.map((contact, index) => (
              <div
                key={index}
                className={`animate-slide-up opacity-0 delay-${(index + 2) * 100} glass-card p-4 md:p-6 rounded-xl md:rounded-2xl`}
              >
                <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-3 md:mb-4 tracking-wide">
                  {contact.name}
                </h3>
                <div className="flex flex-wrap gap-2 md:flex-col md:gap-3">
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-2 md:gap-3 text-sm md:text-base text-muted-foreground hover:text-primary transition-colors font-accent bg-glass/50 px-3 py-2 rounded-lg md:bg-transparent md:px-0 md:py-0"
                  >
                    <Phone className="w-4 h-4 md:w-5 md:h-5" />
                    <span>{contact.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 md:gap-3 text-sm md:text-base text-muted-foreground hover:text-green-400 transition-colors font-accent bg-glass/50 px-3 py-2 rounded-lg md:bg-transparent md:px-0 md:py-0"
                  >
                    <MessageCircle className="w-4 h-4 md:w-5 md:h-5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Email and social */}
          <div className="animate-slide-up opacity-0 delay-400 glass-card p-5 md:p-8 rounded-xl md:rounded-2xl text-center">
            <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-4 md:mb-6 tracking-wide">
              Connect With Us
            </h3>
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2 md:gap-4">
              <Button
                variant="glass"
                size="default"
                className="w-full sm:w-auto font-accent text-sm md:text-base"
                onClick={() => window.open("mailto:vivugam26@gbu.edu.in", "_blank")}
              >
                <Mail className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                Email Us
              </Button>
              <Button
                variant="glass"
                size="default"
                className="w-full sm:w-auto font-accent text-sm md:text-base"
                onClick={() => window.open("https://instagram.com/vivugam_26", "_blank")}
              >
                <Instagram className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                Instagram
              </Button>
              <Button
                variant="glass"
                size="default"
                className="w-full sm:w-auto font-accent text-sm md:text-base"
                onClick={() => window.open("https://t.me/vivugam26", "_blank")}
              >
                <Send className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                Telegram
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
