"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ProposalProps {
  onAccept: () => void;
}

const QUESTIONS = [
  "האם תהיי הוולנטיין שלי? 🌹",
  "את בטוחה? 🥺",
  "תחשבי שוב... 💭",
  "באמת לא? 😢",
  "את שוברת לי את הלב 💔",
  "די נו... בבקשה? 🙏",
  "אני אכין לך אוכל טעים! 🍝",
  "אני אעשה לך מסאז'! 💆‍♀️",
  "אין לך ברירה אחרת... 😈",
  "נו תגידי כן! ❤️"
];

const SNARKY_COMMENTS = ["נו מה?", "את רצינית?", "אין לך ברירה", "תנסי שוב", "חחח לא יקרה", "אופס...", "לא לא לא"];

export default function Proposal({ onAccept }: ProposalProps) {
  const [yesScale, setYesScale] = useState(1);
  const [questionIndex, setQuestionIndex] = useState(0);

  const handleNoInteraction = () => {
    // Grow YES button dramatically
    setYesScale((prev) => prev * 1.5); 
    
    // Change Question
    setQuestionIndex((prev) => (prev + 1) % QUESTIONS.length);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full relative z-10 px-4 overflow-hidden">
      <motion.div
        className="bg-white/95 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-2xl text-center max-w-lg w-full border-4 border-pink-200"
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-12 drop-shadow-sm leading-tight min-h-[120px] flex items-center justify-center">
          {QUESTIONS[questionIndex]}
        </h1>

        <div className="flex justify-center items-center gap-8 min-h-[80px] relative">
          {/* YES Button */}
          <motion.button
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl transition-colors z-50 relative"
            style={{ scale: yesScale }}
            onClick={onAccept}
            whileHover={{ scale: yesScale * 1.1 }}
            whileTap={{ scale: yesScale * 0.95 }}
          >
            כן! 💍
          </motion.button>

          {/* NO Button */}
          <motion.button
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full shadow-lg text-xl transition-colors z-10 relative"
            onClick={handleNoInteraction}
            whileHover={{ scale: 0.95 }}
            whileTap={{ scale: 0.9 }}
          >
             לא 😜
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}

