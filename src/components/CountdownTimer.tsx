import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";

// --- Flip Card Component ---
const FlipCard = ({ value, label }: { value: number; label: string }) => {
    const [curr, setCurr] = useState(value);
    const [prev, setPrev] = useState(value);
    const [isFlipping, setIsFlipping] = useState(false);

    // Sync value changes
    useEffect(() => {
        if (value !== curr) {
            setPrev(curr);
            setCurr(value);
            setIsFlipping(true);

            const timeout = setTimeout(() => {
                setIsFlipping(false);
                setPrev(value);
            }, 600);

            return () => clearTimeout(timeout);
        }
    }, [value, curr]);

    const pad = (n: number) => String(n).padStart(2, "0");

    return (
        <div className="flex flex-col items-center gap-4 group relative z-10">

            {/* Container for the Flip Effect */}
            {/* Light Mode: White/Gray Card | Dark Mode: Dark Gray/Black Card */}
            <div className="relative w-24 h-32 sm:w-28 sm:h-36 md:w-32 md:h-40 rounded-xl perspective-1000">

                {/* --- Background Shadow (Static) --- */}
                <div className="absolute inset-0 bg-card dark:bg-card/50 shadow-xl rounded-xl border border-border/50 dark:border-white/10" />

                {/* --- The Split Flap Structure --- */}

                {/* TOP HALF (Static - Next Value) */}
                <div className="absolute top-0 left-0 right-0 h-1/2 overflow-hidden rounded-t-xl z-0 border-b border-black/10 dark:border-white/10">
                    <div className="relative h-[200%] flex items-center justify-center bg-card text-card-foreground">
                        <span className="font-display text-5xl sm:text-6xl md:text-7xl font-bold translate-y-[2%]">
                            {pad(curr)}
                        </span>
                    </div>
                </div>

                {/* BOTTOM HALF (Static - Prev Value) */}
                <div className="absolute bottom-0 left-0 right-0 h-1/2 overflow-hidden rounded-b-xl z-0">
                    <div className="relative h-[200%] flex items-center justify-center -translate-y-1/2 bg-card text-card-foreground">
                        <span className="font-display text-5xl sm:text-6xl md:text-7xl font-bold translate-y-[2%]">
                            {pad(prev)}
                        </span>
                    </div>
                </div>

                {/* FLIPPING LEAVES */}
                {isFlipping && (
                    <>
                        {/* Top Flip Leaf (Previous Value -> Rotates Down) */}
                        <div className="absolute top-0 left-0 right-0 h-1/2 overflow-hidden origin-bottom animate-flip-down-front z-20 backface-hidden rounded-t-xl">
                            <div className="relative h-[200%] flex items-center justify-center bg-card text-card-foreground border-b border-black/10 dark:border-white/10">
                                <span className="font-display text-5xl sm:text-6xl md:text-7xl font-bold translate-y-[2%]">
                                    {pad(prev)}
                                </span>
                            </div>
                            {/* Shadow overlay during flip */}
                            <div className="absolute inset-0 bg-black/0 animate-shadow-front pointer-events-none" />
                        </div>

                        {/* Bottom Flip Leaf (Next Value -> Rotates Up) */}
                        <div className="absolute bottom-0 left-0 right-0 h-1/2 overflow-hidden origin-top animate-flip-down-back z-20 backface-hidden rounded-b-xl">
                            <div className="relative h-[200%] flex items-center justify-center -translate-y-1/2 bg-card text-card-foreground">
                                <span className="font-display text-5xl sm:text-6xl md:text-7xl font-bold translate-y-[2%]">
                                    {pad(curr)}
                                </span>
                            </div>
                            {/* Highlight overlay during flip */}
                            <div className="absolute inset-0 bg-white/0 animate-highlight-back pointer-events-none" />
                        </div>
                    </>
                )}

                {!isFlipping && (
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                        {/* Center line decorator - subtle */}
                        <div className="w-full h-px bg-black/5 dark:bg-white/10" />
                    </div>
                )}

            </div>

            {/* Label */}
            <div className="flex items-center gap-2 text-muted-foreground transition-colors duration-300">
                <span className="font-accent text-xs sm:text-sm md:text-base tracking-[0.25em] uppercase font-semibold">
                    {label}
                </span>
            </div>

        </div>
    );
};

// --- Main Component ---
const CountdownTimer = () => {
    const eventDate = new Date("2026-02-06T09:00:00").getTime();
    const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date().getTime();
            const diff = eventDate - now;
            if (diff > 0) {
                setTimeLeft({
                    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
                    seconds: Math.floor((diff % (1000 * 60)) / 1000),
                });
            }
        };
        calculateTimeLeft();
        const interval = setInterval(calculateTimeLeft, 1000);
        return () => clearInterval(interval);
    }, [eventDate]);

    const timeUnits = [
        { label: "DAYS", value: timeLeft.days },
        { label: "HOURS", value: timeLeft.hours },
        { label: "MINS", value: timeLeft.minutes },
        { label: "SECS", value: timeLeft.seconds },
    ];

    return (
        <div className="w-full max-w-5xl mx-auto p-4 flex justify-center">
            <style>{`
        .perspective-1000 { perspective: 1000px; }
        .backface-hidden { backface-visibility: hidden; }
        
        @keyframes flip-down-front {
          0% { transform: rotateX(0deg); }
          100% { transform: rotateX(-180deg); }
        }
        @keyframes flip-down-back {
          0% { transform: rotateX(180deg); }
          100% { transform: rotateX(0deg); }
        }
        @keyframes shadow-front {
          0% { background-color: rgba(0,0,0,0); }
          100% { background-color: rgba(0,0,0,0.3); }
        }
        @keyframes highlight-back {
          0% { background-color: rgba(255,255,255,0.1); }
          100% { background-color: rgba(255,255,255,0); }
        }
        
        .animate-flip-down-front { animation: flip-down-front 0.6s cubic-bezier(0.455, 0.030, 0.515, 0.955) forwards; }
        .animate-flip-down-back { animation: flip-down-back 0.6s cubic-bezier(0.455, 0.030, 0.515, 0.955) forwards; }
        .animate-shadow-front { animation: shadow-front 0.6s linear forwards; }
        .animate-highlight-back { animation: highlight-back 0.6s linear forwards; }
      `}</style>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 md:gap-10">
                {timeUnits.map((unit, index) => (
                    <div key={unit.label} className="relative flex items-center justify-center px-2 py-2">

                        <FlipCard value={unit.value} label={unit.label} />

                        {/* Separators */}
                        {index < timeUnits.length - 1 && (
                            <div className="hidden sm:flex flex-col gap-3 mb-10 opacity-50 mx-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-foreground/60" />
                                <div className="w-1.5 h-1.5 rounded-full bg-foreground/60" />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CountdownTimer;
