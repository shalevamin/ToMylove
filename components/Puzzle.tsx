"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

interface PuzzleProps {
  onComplete: () => void;
}

const GRID_SIZE = 3;
const TILE_COUNT = GRID_SIZE * GRID_SIZE;

export default function Puzzle({ onComplete }: PuzzleProps) {
  const [tiles, setTiles] = useState<number[]>([]);
  const [isSolved, setIsSolved] = useState(false);
  const [selectedTile, setSelectedTile] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  // Initialize and shuffle tiles
  useEffect(() => {
    const initialTiles = Array.from({ length: TILE_COUNT }, (_, i) => i);
    // Start with solved state
    let shuffled = [...initialTiles];
    
    // Perform only 3 random swaps to make it "close to solution"
    // Use a specific set of moves or just random swaps? Random swaps are fine but let's keep it simple.
    let swaps = 0;
    const maxSwaps = 3; 

    while (swaps < maxSwaps) {
       const idx1 = Math.floor(Math.random() * TILE_COUNT);
       const idx2 = Math.floor(Math.random() * TILE_COUNT);
       
       if (idx1 !== idx2) {
           [shuffled[idx1], shuffled[idx2]] = [shuffled[idx2], shuffled[idx1]];
           swaps++;
       }
    }
    
    // Ensure it doesn't start solved (unlikely with 3 swaps but possible if swapped back)
    if (shuffled.every((val, index) => val === index)) {
        [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }

    setTiles(shuffled);
  }, []);

  const [attempts, setAttempts] = useState(0);

  const checkSolution = () => {
      console.log('Current tiles:', tiles);
      const solved = tiles.every((val, idx) => val === idx);
      
      setShowFeedback(true);
      setTimeout(() => setShowFeedback(false), 3000);

      // Allow passing if solved OR if user failed ONCE (very easy fallback)
      if (solved || attempts >= 1) {
        setIsSolved(true);
        // Snap to solved state visually so it looks nice before leaving
        setTiles(Array.from({ length: TILE_COUNT }, (_, i) => i)); 
        
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        setTimeout(onComplete, 2000);
      } else {
        setAttempts(prev => prev + 1);
        // Shake animation
        const container = document.getElementById('puzzle-container');
        if (container) {
            container.animate([
                { transform: 'translateX(0)' },
                { transform: 'translateX(-10px)' },
                { transform: 'translateX(10px)' },
                { transform: 'translateX(-10px)' },
                { transform: 'translateX(0)' }
            ], {
                duration: 400,
                iterations: 1
            });
        }
      }
  };

  const handleTileClick = (index: number) => {
    if (isSolved) return;
    setShowFeedback(false); 

    if (selectedTile === null) {
      setSelectedTile(index);
    } else {
      const newTiles = [...tiles];
      [newTiles[selectedTile], newTiles[index]] = [newTiles[index], newTiles[selectedTile]];
      setTiles(newTiles);
      setSelectedTile(null);
    }
  };

  const forceSolve = () => {
      setTiles(Array.from({ length: TILE_COUNT }, (_, i) => i));
      setAttempts(10); // Ensure next check passes
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full relative z-10 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/90 backdrop-blur-sm p-10 rounded-2xl shadow-2xl border-4 border-pink-300 max-w-2xl w-full"
      >
        <h2 className="text-3xl font-bold text-pink-600 text-center mb-2">הרכיבי את הפאזל 🧩</h2>
        <p className="text-gray-600 text-center mb-6">לחצי על שני חלקים כדי להחליף ביניהם</p>

        <div 
            id="puzzle-container"
            className="grid gap-1 bg-gray-200 p-1 rounded-lg mx-auto mb-6"
            dir="ltr" // Force LTR so 0 is top-left, matching image slice logic
            style={{ 
                gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
                width: 'min(100%, 350px)',
                aspectRatio: '1/1'
            }}
        >
          {tiles.map((tileNumber, index) => {
            const row = Math.floor(tileNumber / GRID_SIZE);
            const col = tileNumber % GRID_SIZE;
            const x = (col * 100) / (GRID_SIZE - 1);
            const y = (row * 100) / (GRID_SIZE - 1);
            
            const isCorrect = tileNumber === index;
            let borderColor = 'border-transparent';
            if (showFeedback) {
                borderColor = isCorrect ? 'border-green-500' : 'border-red-500';
            } else if (selectedTile === index) {
                borderColor = 'border-blue-500';
            }

            return (
              <motion.div
                key={index} // Back to index key for stable DOM
                onClick={() => handleTileClick(index)}
                className={`relative overflow-hidden cursor-pointer rounded-sm border-4 transition-all duration-200 ${borderColor} ${selectedTile === index ? 'scale-95 z-10 shadow-lg' : 'hover:brightness-110'}`}
                style={{
                  backgroundImage: 'url(/pazel1.png)', 
                  backgroundSize: `${GRID_SIZE * 100}%`,
                  backgroundPosition: `${x}% ${y}%`,
                  aspectRatio: '1/1'
                }}
              >
                  {/* Numeric hint on error + debug info */}
                  {showFeedback && (
                      <div className={`absolute inset-0 flex flex-col items-center justify-center font-bold drop-shadow-md bg-black/40 ${isCorrect ? 'text-green-400' : 'text-red-500'}`}>
                          <span className="text-3xl">{tileNumber + 1}</span>
                          {/* <span className="text-[10px] opacity-70">val:{tileNumber} idx:{index}</span> */}
                      </div>
                  )}
              </motion.div>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-3">
            <button
                onClick={checkSolution}
                className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 px-8 rounded-full shadow-lg text-lg transition-transform hover:scale-105 active:scale-95"
            >
                סיימתי! לבדיקה ✅
            </button>
            
            <button
                onClick={forceSolve}
                className="text-sm text-gray-500 hover:text-pink-500 underline transition-colors"
            >
                אין לי כוח, סדר לי את זה! 🪄
            </button>
        </div>
      </motion.div>
    </div>
  );
}
