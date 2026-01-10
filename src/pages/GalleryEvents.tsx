
import { ArrowLeft, Music, Camera, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const galleryItems = [
    {
        id: 1,
        title: "DJ VVN Live",
        category: "DJ Night",
        image: "https://images.unsplash.com/photo-1571266028243-3716f02d2d2e?q=80&w=1000&auto=format&fit=crop",
        size: "large"
    },
    {
        id: 2,
        title: "Neon Crowd",
        category: "Atmosphere",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000&auto=format&fit=crop",
        size: "normal"
    },
    {
        id: 3,
        title: "Laser Show",
        category: "Visuals",
        image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000&auto=format&fit=crop",
        size: "tall"
    },
    {
        id: 4,
        title: "Super Singer",
        category: "Concert",
        image: "https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=1000&auto=format&fit=crop",
        size: "normal"
    },
    {
        id: 5,
        title: "Cultural Dance",
        category: "Cultural",
        image: "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=1000&auto=format&fit=crop",
        size: "tall"
    },
    {
        id: 6,
        title: "Bike Stunt",
        category: "Action",
        image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop",
        size: "wide"
    }
];

const GalleryEvents = () => {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Immersive Header */}
            <div className="relative py-16 md:py-20 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30 blur-sm" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/80 to-black" />

                <div className="container mx-auto relative z-10 text-center">
                    <div className="flex justify-center mb-8">
                        <Link to="/#events" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-sm font-medium hover:bg-white/20">
                            <ArrowLeft className="w-4 h-4" /> Back to Events
                        </Link>
                    </div>
                    <h1 className="animate-fade-in-up opacity-0 [animation-delay:100ms] font-display text-6xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/40 mb-6 tracking-tighter">
                        NIGHT LIFE
                    </h1>
                    <p className="animate-fade-in-up opacity-0 [animation-delay:300ms] font-accent text-xl md:text-2xl text-white/70 max-w-2xl mx-auto uppercase tracking-widest">
                        A Visual Experience // DJ Night // Culturals
                    </p>
                </div>
            </div>

            {/* Masonry Grid */}
            <div className="container mx-auto px-4 pb-20">
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
                    {galleryItems.map((item, index) => (
                        <div
                            key={item.id}
                            className={`
                relative group rounded-2xl overflow-hidden cursor-pointer animate-fade-in
                ${item.size === 'large' ? 'md:col-span-2 md:row-span-2' : ''}
                ${item.size === 'tall' ? 'md:row-span-2' : ''}
                ${item.size === 'wide' ? 'md:col-span-2' : ''}
              `}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                            <div className="absolute bottom-0 left-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="text-xs font-accent text-glow-cyan uppercase tracking-wider mb-2 block">
                                    {item.category}
                                </span>
                                <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default GalleryEvents;
