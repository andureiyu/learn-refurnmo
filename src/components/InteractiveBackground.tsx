'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ 
        x: e.clientX / window.innerWidth, 
        y: e.clientY / window.innerHeight 
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated mesh gradient overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at ${50 + mousePosition.x * 20}% ${50 + mousePosition.y * 20}%, 
              rgba(255,255,255,0.1) 0%, 
              transparent 50%),
            radial-gradient(circle at ${30 + mousePosition.x * -15}% ${70 + mousePosition.y * -15}%, 
              rgba(255,255,255,0.05) 0%, 
              transparent 40%),
            radial-gradient(circle at ${80 + mousePosition.x * 10}% ${30 + mousePosition.y * 10}%, 
              rgba(255,255,255,0.08) 0%, 
              transparent 45%)
          `
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating geometric shapes */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${10 + (i * 12)}%`,
            top: `${15 + (i * 8)}%`,
            width: `${20 + (i * 5)}px`,
            height: `${20 + (i * 5)}px`,
          }}
          animate={{
            x: [0, 30, 0],
            y: [0, -40, 0],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        >
          <div 
            className="w-full h-full border border-white/20 rounded-lg transform rotate-45"
            style={{
              background: 'linear-gradient(45deg, rgba(255,255,255,0.05), transparent)'
            }}
          />
        </motion.div>
      ))}

      {/* Ripple effects */}
      <motion.div
        className="absolute"
        style={{
          left: `${mousePosition.x * 100}%`,
          top: `${mousePosition.y * 100}%`,
          transform: 'translate(-50%, -50%)'
        }}
        animate={{
          scale: [0, 2, 0],
          opacity: [0.5, 0.1, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut"
        }}
      >
        <div className="w-32 h-32 border border-white/20 rounded-full" />
      </motion.div>
    </div>
  );
}
