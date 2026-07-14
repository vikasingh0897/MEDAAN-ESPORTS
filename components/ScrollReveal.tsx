import React, { useRef, useEffect, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: string; // e.g., 'animate-fade-in-up'
  delay?: string; // e.g., '200ms'
  className?: string;
  threshold?: number;
  enableReplay?: boolean; // Control if animation repeats on re-entry
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  animation = 'animate-fade-in-up', 
  delay = '0ms',
  className = '',
  threshold = 0.15,
  enableReplay = true
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (!enableReplay) observer.disconnect();
        } else if (enableReplay) {
          // Reset visibility when element leaves viewport
          setIsVisible(false);
        }
      },
      { 
        threshold,
        // Trigger slightly before it leaves fully to avoid flickering at edges
        rootMargin: '0px 0px -50px 0px' 
      }
    );

    observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [threshold, enableReplay]);

  return (
    <div 
      ref={ref} 
      // Increased duration-700 to duration-1000 for slower transitions when toggling classes
      className={`${className} transition-opacity duration-1000 ease-out will-change-transform ${isVisible ? animation : 'opacity-0'}`} 
      style={{ animationDelay: isVisible ? delay : '0ms' }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;