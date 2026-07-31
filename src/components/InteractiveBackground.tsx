import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export const InteractiveBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Simplified parallax layers
  const parallaxX1 = useTransform(smoothX, [-1, 1], [-20, 20]);
  const parallaxY1 = useTransform(smoothY, [-1, 1], [-20, 20]);
  
  const parallaxX2 = useTransform(smoothX, [-1, 1], [30, -30]);
  const parallaxY2 = useTransform(smoothY, [-1, 1], [30, -30]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
      mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Reduced particles
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; opacity: number; speed: number }>>([]);
  
  useEffect(() => {
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.3 + 0.1,
      speed: Math.random() * 15 + 15,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-zinc-950">
      {/* Lighter Performance Backgrounds (CSS Gradients instead of blur) */}
      <motion.div 
        className="absolute top-0 left-0 w-[100vw] h-[100vw] opacity-20 pointer-events-none"
        style={{ 
          x: parallaxX1, 
          y: parallaxY1,
          background: 'radial-gradient(circle, rgba(139,92,246,0.5) 0%, rgba(0,0,0,0) 60%)'
        }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute bottom-0 right-0 w-[100vw] h-[100vw] opacity-10 pointer-events-none"
        style={{ 
          x: parallaxX2, 
          y: parallaxY2,
          background: 'radial-gradient(circle, rgba(236,72,153,0.5) 0%, rgba(0,0,0,0) 60%)'
        }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Interactive Particles */}
      {particles.map((p) => {
        return (
          <motion.div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              x: p.id % 2 === 0 ? parallaxX1 : parallaxX2,
              y: p.id % 2 === 0 ? parallaxY1 : parallaxY2,
            }}
          >
            <motion.div
              className="rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              style={{
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -15, 0],
                opacity: [p.opacity, p.opacity * 1.5, p.opacity],
              }}
              transition={{
                duration: p.speed,
                repeat: Infinity,
                ease: "easeInOut",
                delay: p.id * 0.2,
              }}
            />
          </motion.div>
        );
      })}
    </div>
  );
};
