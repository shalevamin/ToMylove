"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, RotateCw, Info } from "lucide-react";

interface CaptchaProps {
  onVerify: () => void;
}

export default function Captcha({ onVerify }: CaptchaProps) {
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [verifying, setVerifying] = useState(false);

  // 9 images
  const images = Array.from({ length: 9 }).map((_, i) => i);

  const toggleSelection = (index: number) => {
    if (selected.includes(index)) {
      setSelected(selected.filter((i) => i !== index));
    } else {
      setSelected([...selected, index]);
    }
  };

  const handleVerify = () => {
    setVerifying(true);
    // Fake verification delay
    setTimeout(() => {
      onVerify();
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1.15 }}
      className="bg-white p-3 rounded-sm shadow-xl w-[500px] max-w-full text-black font-sans relative z-10"
      dir="rtl"
    >
      {!expanded ? (
        <div className="flex items-center justify-between bg-[#f9f9f9] border border-[#d3d3d3] p-4 rounded-sm">
          <div className="flex items-center gap-3">
             <div
              className={`w-6 h-6 border-2 rounded-sm cursor-pointer bg-white transition-colors ${verifying ? 'border-[#1A73E8]' : 'border-[#c1c1c1] hover:border-[#b2b2b2]'}`}
              onClick={() => {
                  if (!verifying) setExpanded(true);
              }}
            />
            <span className="text-sm font-medium text-[#282828] select-none">אני לא רובוט</span>
          </div>
          <div className="flex flex-col items-center justify-center text-[10px] text-[#555]">
            {/* <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" alt="reCAPTCHA" className="w-8 h-8 opacity-70" /> */}
            <div className="text-2xl animate-pulse">❤️</div>
            <span className="mt-1">reCAPTCHA</span>
            <div className="flex gap-1 text-[8px] text-[#555]/70">
              <span>פרטיות</span>
              <span>-</span>
              <span>תנאים</span>
            </div>
          </div>
        </div>
      ) : (
        <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex flex-col gap-2"
        >
          <div className="bg-[#1A73E8] text-white p-4 rounded-t-sm flex justify-between items-start relative">
             <div className="flex flex-col">
                <span className="text-lg font-bold leading-tight">סמני את כל התמונות</span>
                <span className="text-lg font-normal leading-tight">של אהבת חייך , המלך שלך , כל עולמך</span>
             </div>
             {/* Placeholder for target image */}
             <div className="w-16 h-16 bg-white/20 rounded-sm overflow-hidden">
                <img src="/cap1.JPG" alt="Target" className="w-full h-full object-cover opacity-80" />
             </div>
          </div>
          
          <div className="grid grid-cols-3 gap-1">
            {images.map((i) => (
              <div
                key={i}
                className="relative cursor-pointer aspect-square bg-gray-200 overflow-hidden"
                onClick={() => toggleSelection(i)}
              >
                <img
                  src={`/cap${i + 1}.JPG`} 
                  alt="candidate"
                  className={`w-full h-full object-cover transition-transform duration-200 ${selected.includes(i) ? 'scale-90' : 'scale-100'}`}
                />
                {selected.includes(i) && (
                   <div className="absolute top-1 right-1 bg-[#1A73E8] rounded-full p-0.5 z-10 shadow-sm leading-none">
                      <Check className="w-3 h-3 text-white" />
                   </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-2 border-t border-gray-200 pt-2 p-1">
            <div className="flex gap-4 text-gray-500">
                <RotateCw className="w-5 h-5 cursor-pointer hover:text-gray-700" />
                <Info className="w-5 h-5 cursor-pointer hover:text-gray-700" />
            </div>
            
            <button
               className="bg-[#1A73E8] text-white px-6 py-2 rounded-sm font-bold text-sm hover:bg-[#1557b0] transition-colors disabled:opacity-50"
               onClick={handleVerify}
               disabled={verifying}
            >
              {verifying ? "מאמת..." : "אישור"}
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
