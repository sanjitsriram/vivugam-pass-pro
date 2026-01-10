import { useState, useEffect, useRef } from "react";

interface FlipCardProps {
  value: number;
  label: string;
}

const FlipCard = ({ value, label }: FlipCardProps) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isFlipping, setIsFlipping] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (prevValue.current !== value) {
      setIsFlipping(true);
      
      const timeout = setTimeout(() => {
        setDisplayValue(value);
        setIsFlipping(false);
      }, 300);

      prevValue.current = value;
      return () => clearTimeout(timeout);
    }
  }, [value]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative perspective-500">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-secondary/20 rounded-xl blur-lg" />
        
        {/* Card container */}
        <div className="relative w-14 h-16 sm:w-20 sm:h-24 md:w-24 md:h-28 overflow-hidden rounded-xl">
          {/* Top half */}
          <div className="absolute inset-x-0 top-0 h-1/2 bg-glass/70 backdrop-blur-md border-x border-t border-glass-border rounded-t-xl overflow-hidden z-10">
            <div className="absolute inset-0 flex items-end justify-center pb-0">
              <span className="font-display text-3xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white to-white/80 translate-y-1/2">
                {String(displayValue).padStart(2, "0")}
              </span>
            </div>
          </div>
          
          {/* Bottom half */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-glass/50 backdrop-blur-md border-x border-b border-glass-border rounded-b-xl overflow-hidden">
            <div className="absolute inset-0 flex items-start justify-center pt-0">
              <span className="font-display text-3xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white/70 to-white/50 -translate-y-1/2">
                {String(displayValue).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Middle line */}
          <div className="absolute inset-x-0 top-1/2 h-px bg-black/30 z-20" />
          
          {/* Flip animation overlay */}
          <div
            className={`absolute inset-x-0 top-0 h-1/2 bg-glass/80 backdrop-blur-md border-x border-t border-glass-border rounded-t-xl overflow-hidden origin-bottom z-30 ${
              isFlipping ? "animate-flip-top" : "opacity-0"
            }`}
          >
            <div className="absolute inset-0 flex items-end justify-center pb-0">
              <span className="font-display text-3xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white to-white/80 translate-y-1/2">
                {String(prevValue.current).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div
            className={`absolute inset-x-0 bottom-0 h-1/2 bg-glass/60 backdrop-blur-md border-x border-b border-glass-border rounded-b-xl overflow-hidden origin-top z-30 ${
              isFlipping ? "animate-flip-bottom" : "opacity-0"
            }`}
          >
            <div className="absolute inset-0 flex items-start justify-center pt-0">
              <span className="font-display text-3xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white/70 to-white/50 -translate-y-1/2">
                {String(value).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <span className="mt-2 sm:mt-3 text-[10px] sm:text-xs md:text-sm font-accent text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
};

const CountdownTimer = () => {
  const eventDate = new Date("2026-02-06T09:00:00").getTime();
  
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const difference = eventDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [eventDate]);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center gap-2 sm:gap-4 md:gap-6">
      {timeUnits.map((unit, index) => (
        <div key={unit.label} className="flex items-center gap-2 sm:gap-4">
          <FlipCard value={unit.value} label={unit.label} />
          {index < timeUnits.length - 1 && (
            <span className="font-display text-2xl sm:text-3xl md:text-4xl text-primary/60 hidden sm:block">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
