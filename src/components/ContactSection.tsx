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
    <section id="contact" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-muted/30 to-background" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-glow-magenta/10 rounded-full blur-[120px]" />

      <div className="container relative z-10">
        <div className="text-center mb-12">
          <h2 className="animate-slide-up opacity-0 font-display text-4xl md:text-5xl font-bold mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="animate-slide-up opacity-0 delay-100 text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions? We're here to help you!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {contacts.map((contact, index) => (
              <div
                key={index}
                className={`animate-slide-up opacity-0 delay-${(index + 2) * 100} glass-card p-6 rounded-2xl`}
              >
                <h3 className="font-display text-lg font-bold text-foreground mb-4">
                  {contact.name}
                </h3>
                <div className="space-y-3">
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    <span>{contact.phone}</span>
                  </a>
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground hover:text-green-400 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Email and social */}
          <div className="animate-slide-up opacity-0 delay-400 glass-card p-8 rounded-2xl text-center">
            <h3 className="font-display text-xl font-bold text-foreground mb-6">
              Connect With Us
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="glass"
                size="lg"
                onClick={() => window.open("mailto:vivugam26@gbu.edu.in", "_blank")}
              >
                <Mail className="w-5 h-5 mr-2" />
                vivugam26@gbu.edu.in
              </Button>
              <Button
                variant="glass"
                size="lg"
                onClick={() => window.open("https://instagram.com/vivugam_26", "_blank")}
              >
                <Instagram className="w-5 h-5 mr-2" />
                @vivugam_26
              </Button>
              <Button
                variant="glass"
                size="lg"
                onClick={() => window.open("https://t.me/vivugam26", "_blank")}
              >
                <Send className="w-5 h-5 mr-2" />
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
