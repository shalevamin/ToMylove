"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

interface EnvelopeProps {
  onOpen: () => void;
}

export default function Envelope({ onOpen }: EnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    
    // Trigger confetti
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      zIndex: 100 // Ensure it's above everything
    });
  };

  return (
    <div className="flex items-center justify-center min-h-screen w-full overflow-hidden p-4">
      <div 
        className={`relative w-[300px] h-[200px] bg-red-600 flex justify-center z-0 transition-transform duration-500 ${!isOpen ? 'cursor-pointer hover:scale-105 scale-125' : 'scale-100'}`}
        onClick={!isOpen ? handleOpen : undefined}
      >
        {/* Lid One (Closed State) */}
        <div 
            className={`absolute top-0 left-0 w-full h-full border-r-[150px] border-r-transparent border-b-[100px] border-b-transparent border-l-[150px] border-l-transparent origin-top transition-all duration-500 z-30
            ${isOpen ? 'border-t-[100px] border-t-red-700 rotate-x-90 opacity-0 delay-0' : 'border-t-[100px] border-t-red-500 rotate-x-0 delay-500'}`}
            style={{ transform: isOpen ? 'rotateX(90deg)' : 'rotateX(0deg)' }}
        ></div>

        {/* Lid Two (Open State) */}
        <div 
            className={`absolute top-0 left-0 w-full h-full border-r-[150px] border-r-transparent border-b-[100px] border-b-transparent border-l-[150px] border-l-transparent origin-top transition-all duration-500 z-10
            ${isOpen ? 'border-t-[100px] border-t-red-600 rotate-x-180 delay-250' : 'border-t-[100px] border-t-red-600 rotate-x-90 delay-500'}`}
             style={{ transform: isOpen ? 'rotateX(180deg)' : 'rotateX(90deg)' }}
        ></div>

        {/* Envelope Body (Front) */}
        <div className="absolute top-0 left-0 w-full h-full border-t-[100px] border-t-transparent border-r-[150px] border-r-red-200 border-b-[100px] border-b-red-200 border-l-[150px] border-l-red-300 z-30 pointer-events-none"></div>

        {/* Letter */}
        <motion.div
            className="absolute top-0 bg-white rounded-xl z-20 flex flex-col items-center p-6 border shadow-2xl"
            initial={{ width: '90%', height: '90%', y: 20, zIndex: 1 }}
            animate={isOpen ? { width: '85vw', maxWidth: '500px', height: '65vh', y: '-50%', x: '-50%', zIndex: 100, position: 'fixed', top: '50%', left: '50%' } : { width: '90%', height: '90%', y: 20, x: 0, zIndex: 1, position: 'absolute', top: 0, left: 0 }}
            transition={{ delay: isOpen ? 0.3 : 0, duration: 0.6, type: "spring" }}
            onClick={(e) => e.stopPropagation()} 
        >
             <div className="flex-1 w-full overflow-hidden flex flex-col items-center justify-between h-full py-2">
                <div className="text-pink-600 font-bold text-2xl mb-4 whitespace-nowrap pt-2 drop-shadow-sm text-center">לאיילולי שלי 👑</div>
                
                <div className="text-gray-800 text-base sm:text-lg leading-relaxed space-y-4 text-right w-full px-6 font-medium flex-1 flex flex-col justify-center overflow-y-auto scrollbar-hide" dir="rtl">
                    <p>אהובתי רק רציתי להגיד לך שאני אוהב אותך ואת המלכה שלי , את האושר שלי והנחת שלי בערב ! ❤️</p>
                    <p>אני כלכך שמח שיש לי אותך ואני יודע שאנחנו בתקופה קצת עמוסה אבל חשוב לי לעצור רגע ולהעריך אותך אהובתי את האושר שלי ! ✨</p>
                    <p>אנחנו עוברים הכל ביחד ואני שמח כלכך שאנחנו ביחד ואת מקדמת את עצמך ומתפתחת אני באמת גאה בך ברמות ❤️</p>
                </div>

                <div className="w-full mt-6 pt-4 border-t border-gray-100 px-4">
                    <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            onOpen();
                        }}
                        className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-6 rounded-full shadow-lg transition-colors text-2xl transform hover:scale-105 active:scale-95"
                    >
                        המשך ❤️
                    </button>
                </div>
            </div>
        </motion.div>

        {/* Seal (Optional addition to match previous style) */}
        {!isOpen && (
             <div className="absolute top-[40%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-40 animate-pulse pointer-events-none">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center border-2 border-red-700 shadow-lg">
                    <span className="text-2xl pt-1">❤️</span>
                </div>
            </div>
        )}
      </div>
    </div>
  );
}
