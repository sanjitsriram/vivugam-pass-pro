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
    <div className="flex flex-col items-center group">
      <div className="relative perspective-500">
        {/* Outer glow ring */}
        <div className="absolute -inset-1 bg-gradient-to-br from-secondary via-primary to-accent rounded-2xl opacity-60 blur-md group-hover:opacity-80 transition-opacity" />
        
        {/* Card container */}
        <div className="relative w-16 h-20 sm:w-22 sm:h-28 md:w-28 md:h-32 overflow-hidden rounded-2xl bg-gradient-to-br from-card to-background border-2 border-secondary/50 shadow-2xl">
          {/* Inner gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 via-transparent to-primary/10" />
          
          {/* Number display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span 
              className={`font-display text-4xl sm:text-5xl md:text-6xl font-bold gradient-text transition-transform duration-300 ${
                isFlipping ? "scale-90 opacity-50" : "scale-100 opacity-100"
              }`}
            >
              {String(displayValue).padStart(2, "0")}
            </span>
          </div>

          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
          
          {/* Bottom accent line */}
          <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-secondary via-primary to-accent" />
        </div>
      </div>
      
      <span className="mt-3 sm:mt-4 text-xs sm:text-sm font-accent text-secondary uppercase tracking-widest font-semibold">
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
    { label: "Mins", value: timeLeft.minutes },
    { label: "Secs", value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center items-end gap-3 sm:gap-5 md:gap-8">
      {timeUnits.map((unit, index) => (
        <div key={unit.label} className="flex items-center gap-3 sm:gap-5">
          <FlipCard value={unit.value} label={unit.label} />
          {index < timeUnits.length - 1 && (
            <div className="flex flex-col gap-2 mb-8">
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse delay-150" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
