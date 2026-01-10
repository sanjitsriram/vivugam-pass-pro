import { Music, Mic, Star, Sparkles } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const guests = {
    day1: [
        {
            name: "Michael Deva",
            role: "Dancer",
            image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1000&auto=format&fit=crop", // Placeholder: Musician/Concert vibe
            tag: "Live Performance"
        },
        {
            name: "DJ VVN",
            role: "Pro DJ",
            image: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=1000&auto=format&fit=crop", // Placeholder: DJ Deck
            tag: "Live Mix"
        },
        {
            name: "Gowri Nayana",
            role: "Dancer",
            image: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=1000&auto=format&fit=crop", // Placeholder: Singer
            tag: "Live Performance"
        }
    ],
    day2: [
        {
            name: "KPY Amudhavanan",
            role: "Comedian / Artist",
            image: "https://images.unsplash.com/photo-1525926477800-7a3be58cb72b?q=80&w=1000&auto=format&fit=crop", // Placeholder: Stage Perf
            tag: "Variety Show"
        },
        {
            name: "John Jerome & Jeevitha ",
            role: "Super Singer ",
            image: "https://images.unsplash.com/photo-1520697925232-a567c9c0631e?q=80&w=1000&auto=format&fit=crop", // Placeholder: Male Singer
            tag: "Star Performer"
        },
        {
            name: "Darwin",
            role: "Actor",
            image: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1000&auto=format&fit=crop", // Placeholder: Duo/Perf
            tag: "Live "
        }
    ]
};

interface Guest {
    name: string;
    role: string;
    image: string;
    tag: string;
}

const GuestCard = ({ guest, delay }: { guest: Guest; delay: number }) => (
    <div
        className="group relative h-[400px] w-full overflow-hidden rounded-2xl bg-card border border-white/10 shadow-xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
        style={{ animationDelay: `${delay}ms` }}
    >
        {/* Image Background */}
        <div className="absolute inset-0">
            <img
                src={guest.image}
                alt={guest.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-70 transition-opacity duration-500" />
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-start translate-y-2 group-hover:translate-y-0 transition-transform duration-500">

            {/* Tag */}
            <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/20 backdrop-blur-md px-3 py-1 text-xs font-medium text-primary border border-primary/20">
                <Sparkles className="h-3 w-3" />
                {guest.tag}
            </span>

            {/* Name */}
            <h3 className="font-display text-4xl font-bold text-white mb-1 drop-shadow-lg tracking-wide">
                {guest.name}
            </h3>

            {/* Role */}
            <p className="font-accent text-lg text-gray-300 font-medium tracking-wider uppercase">
                {guest.role}
            </p>

            {/* Decorative Line */}
            <div className="mt-4 h-1 w-12 bg-gradient-to-r from-glow-cyan to-glow-magenta rounded-full origin-left transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100" />
        </div>

        {/* Glass Shine */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
);

const GuestSection = () => {
    return (
        <section className="relative w-full py-20 px-4 overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <ScrollReveal>
                        <h2 className="font-display text-6xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-foreground to-muted-foreground drop-shadow-sm">
                            STAR NIGHT
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal delay="100ms">
                        <div className="flex items-center justify-center gap-3">
                            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
                            <p className="font-accent text-lg md:text-xl text-muted-foreground uppercase tracking-[0.3em]">
                                Meet The Celebrities
                            </p>
                            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
                        </div>
                    </ScrollReveal>
                </div>

                {/* Day 1 Section */}
                <div className="mb-20">
                    <div className="flex items-center gap-4 mb-8 pl-2 border-l-4 border-glow-cyan">
                        <Music className="w-8 h-8 text-glow-cyan" />
                        <h3 className="font-display text-4xl text-foreground">DAY 01 <span className="text-muted-foreground text-2xl font-accent ml-2 tracking-wide">// FEB 06</span></h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {guests.day1.map((guest, idx) => (
                            <ScrollReveal key={guest.name} delay={`${idx * 100}ms`} className="h-full">
                                <GuestCard guest={guest} delay={0} />
                            </ScrollReveal>
                        ))}
                    </div>
                </div>

                {/* Day 2 Section */}
                <div>
                    <div className="flex items-center gap-4 mb-8 pl-2 border-l-4 border-glow-magenta">
                        <Mic className="w-8 h-8 text-glow-magenta" />
                        <h3 className="font-display text-4xl text-foreground">DAY 02 <span className="text-muted-foreground text-2xl font-accent ml-2 tracking-wide">// FEB 07</span></h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {guests.day2.map((guest, idx) => (
                            <ScrollReveal key={guest.name} delay={`${idx * 100}ms`} className="h-full">
                                <GuestCard guest={guest} delay={0} />
                            </ScrollReveal>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default GuestSection;
