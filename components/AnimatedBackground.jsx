"use client";

import { motion } from 'framer-motion';

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute -top-32 -right-32 w-96 h-96 bg-[#2E86C1]/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute top-1/3 -left-32 w-80 h-80 bg-[#48C9B0]/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          y: [0, -30, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#2E86C1]/3 rounded-full blur-3xl"
      />

      <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="dna-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <motion.path
              d="M 20 10 Q 30 30 20 50 Q 10 70 20 90"
              stroke="#2E86C1"
              strokeWidth="2"
              fill="none"
              animate={{ pathLength: [0, 1, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.path
              d="M 80 10 Q 70 30 80 50 Q 90 70 80 90"
              stroke="#48C9B0"
              strokeWidth="2"
              fill="none"
              animate={{ pathLength: [0, 1, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 2 }}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dna-pattern)" />
      </svg>
    </div>
  );
}
