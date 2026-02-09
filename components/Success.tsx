"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function Success() {
  useEffect(() => {
    // Trigger confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#4b0082', '#ee82ee'],
        scalar: 1.5, // Larger confetti
        shapes: ['circle', 'square'], // varied shapes
        drift: 0.5,
        gravity: 1.2
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff0000', '#ffa500', '#ffff00', '#008000', '#0000ff', '#4b0082', '#ee82ee'],
        scalar: 1.5,
        shapes: ['circle', 'square'],
        drift: -0.5,
        gravity: 1.2
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
    
    // Additional big burst
    setTimeout(() => {
        confetti({
            particleCount: 200, // More particles
            spread: 100,
            origin: { y: 0.6 },
            scalar: 2.0, // Even larger for the burst
            gravity: 0.8,
            drift: 0
        });
    }, 500);

  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full relative z-10 text-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="bg-white/90 p-6 rounded-3xl shadow-2xl backdrop-blur-md max-w-lg w-full max-h-[90vh] overflow-y-auto"
      >
        <motion.h1 
            className="text-3xl md:text-5xl font-bold text-pink-600 mb-2 drop-shadow-sm"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
        >
          יששש! ידעתי שתסכימי! ❤️
        </motion.h1>
        
        <div className="relative mt-4 group">
            <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white p-2 rounded-lg leading-none">
                <img 
                    src="/couple.JPG" 
                    alt="Happy Couple" 
                    className="rounded-lg shadow-inner w-full max-h-[55vh] object-cover" 
                />
            </div>
        </div>
        
        <p className="mt-4 text-lg text-gray-700 font-medium">
            אני אוהב אותך אהבת חיייי שכל החיים נהיה ביחד!
        </p>
      </motion.div>
    </div>
  );
}
