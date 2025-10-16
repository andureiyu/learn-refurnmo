'use client';

import { motion } from 'framer-motion';
import { FaChair, FaCouch, FaBed, FaTable } from 'react-icons/fa';
import { useState, useEffect } from 'react';

interface FurnitureItem {
  icon: React.ReactNode;
  size: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
}

export default function FloatingFurniture() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ 
        x: (e.clientX / window.innerWidth) * 100, 
        y: (e.clientY / window.innerHeight) * 100 
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const furnitureItems: FurnitureItem[] = [
    {
      icon: <FaChair className="text-white/70" />,
      size: 48,
      x: 70,
      y: 20,
      delay: 0,
      duration: 8
    },
    {
      icon: <FaCouch className="text-white/60" />,
      size: 56,
      x: 85,
      y: 45,
      delay: 2,
      duration: 10
    },
    {
      icon: <FaBed className="text-white/50" />,
      size: 40,
      x: 75,
      y: 70,
      delay: 4,
      duration: 12
    },
    {
      icon: <FaTable className="text-white/65" />,
      size: 44,
      x: 90,
      y: 60,
      delay: 1,
      duration: 9
    }
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {furnitureItems.map((item, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            fontSize: `${item.size}px`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            rotate: [0, 10, 0, -10, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut"
          }}
          whileHover={{
            scale: 1.3,
            rotate: 360,
            transition: { duration: 0.5 }
          }}
        >
          <motion.div
            animate={{
              x: (mousePosition.x - 50) * 0.1,
              y: (mousePosition.y - 50) * 0.1,
            }}
            transition={{ type: "spring", stiffness: 50, damping: 15 }}
            className="relative"
          >
            <motion.div
              className="absolute inset-0 bg-white/10 rounded-full blur-xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: index * 0.5
              }}
            />
            {item.icon}
          </motion.div>
        </motion.div>
      ))}
      
      {/* Floating eco particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-white/30 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
