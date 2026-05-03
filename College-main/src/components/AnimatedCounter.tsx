import React, { useEffect, useState, useRef } from 'react';
import { useInView, useMotionValue, useSpring, useMotionValueEvent } from 'framer-motion';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  className?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ end, suffix = '', className = '' }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 50,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-10px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(end);
    }
  }, [isInView, end, motionValue]);

  useMotionValueEvent(springValue, "change", (latest) => {
    setDisplayValue(Math.floor(latest));
  });

  return (
    <span ref={ref} className={className}>
      {displayValue}
      {suffix}
    </span>
  );
};

export default AnimatedCounter;
