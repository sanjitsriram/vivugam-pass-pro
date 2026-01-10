import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
    children: React.ReactNode;
    animation?: string;
    delay?: string;
    className?: string;
    threshold?: number;
}

const ScrollReveal = ({
    children,
    animation = "animate-fade-in-up",
    delay = "0ms",
    className = "",
    threshold = 0.1
}: ScrollRevealProps) => {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    // Once visible, we can stop observing to prevent re-triggering
                    if (domRef.current) observer.unobserve(domRef.current);
                }
            });
        }, {
            // Trigger when just 10% is visible (good for mobile)
            threshold: threshold,
            // Add a small margin to trigger slightly before it enters properly
            rootMargin: "50px"
        });

        const currentElement = domRef.current;
        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [threshold]);

    return (
        <div
            ref={domRef}
            className={`${className} ${isVisible ? `${animation} opacity-100` : "opacity-0"}`}
            style={{ animationDelay: delay }}
        >
            {children}
        </div>
    );
};

export default ScrollReveal;
