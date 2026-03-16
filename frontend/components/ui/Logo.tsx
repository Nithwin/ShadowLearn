'use client';

import { motion } from 'framer-motion';

export default function Logo() {
  return (
    <div className="relative flex items-center justify-center w-10 h-10">
      {/* Outer Hexagon node */}
      <motion.svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <polygon
          points="50,5 95,25 95,75 50,95 5,75 5,25"
          className="fill-none stroke-primary stroke-[3]"
          strokeDasharray="10 5"
        />
      </motion.svg>

      {/* Inner Core */}
      <motion.div
        className="absolute w-4 h-4 bg-secondary rounded-sm rotate-45 shadow-[0_0_15px_var(--secondary)]"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [45, 135, 45],
          opacity: [0.8, 1, 0.8]
        }}
        transition={{ 
          duration: 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      />

      {/* Connection Points */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary rounded-full"
          style={{
            top: '50%',
            left: '50%',
            transform: `rotate(${angle}deg) translateY(-18px)`
          }}
          animate={{
            boxShadow: ['0 0 0px var(--primary)', '0 0 8px var(--primary)', '0 0 0px var(--primary)']
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.3
          }}
        />
      ))}
    </div>
  );
}
