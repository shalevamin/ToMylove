"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Captcha from "@/components/Captcha";
import Envelope from "@/components/Envelope";
import Proposal from "@/components/Proposal";
import Success from "@/components/Success";
import Puzzle from "@/components/Puzzle";

export default function Home() {
  const [stage, setStage] = useState(0);

  const nextStage = () => setStage((prev) => prev + 1);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden relative">
      <AnimatePresence mode="wait">
        {stage === 0 && (
          <motion.div
            key="captcha"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="z-10 w-full flex justify-center"
          >
            <Captcha onVerify={nextStage} />
          </motion.div>
        )}

        {stage === 1 && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="z-10 w-full h-full flex items-center justify-center absolute inset-0"
          >
            <Envelope onOpen={nextStage} />
          </motion.div>
        )}

        {stage === 2 && (
           <motion.div
            key="puzzle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5 }}
            className="z-10 w-full h-full absolute inset-0 flex items-center justify-center"
          >
             <Puzzle onComplete={nextStage} />
          </motion.div>
        )}

        {stage === 3 && (
          <motion.div
            key="proposal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="z-10 w-full h-full absolute inset-0"
          >
            <Proposal onAccept={nextStage} />
          </motion.div>
        )}

        {stage === 4 && (
          <motion.div
            key="success"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="z-10 w-full h-full absolute inset-0"
          >
            <Success />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
