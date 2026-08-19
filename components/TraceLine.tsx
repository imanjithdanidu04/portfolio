'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

// A PCB-style trace that runs down the left margin of the page.
// It fills with the scroll position, evoking a circuit powering on
// as the visitor moves through the portfolio — a nod to the
// hardware/IoT work the site is showcasing.
export default function TraceLine() {
  const { scrollYProgress } = useScroll();
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-6 top-0 z-40 hidden h-full w-6 md:block"
    >
      <svg
        width="24"
        height="100%"
        viewBox="0 0 24 100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <line
          x1="12"
          y1="0"
          x2="12"
          y2="100"
          stroke="#1D232B"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
        <motion.line
          x1="12"
          y1="0"
          x2="12"
          y2="100"
          stroke="#FFB84D"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength, filter: 'drop-shadow(0 0 4px rgba(255,184,77,0.7))' }}
        />
      </svg>
    </div>
  );
}
