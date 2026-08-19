'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// A small glowing "node" marker — echoes a solder point on the trace line.
// Used to mark each section like a component on a board.
export function Node({ label }: { label: string }) {
  return (
    <div className="mb-4 flex items-center gap-3">
      <motion.span
        initial={{ scale: 0.4, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="h-2.5 w-2.5 rounded-full bg-signal shadow-[0_0_10px_rgba(77,217,196,0.9)]"
      />
      <span className="label-tag">{label}</span>
    </div>
  );
}
