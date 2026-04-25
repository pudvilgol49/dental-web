'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ProgressHUDProps {
  frame: number;
  progress: number;
}

const TOTAL_FRAMES = 240;
const stages = [
  { label: 'Plaque', frame: 0 },
  { label: 'Tartar', frame: 60 },
  { label: 'Gingivitis', frame: 100 },
  { label: 'Decay', frame: 150 },
  { label: 'Periodontitis', frame: 200 },
];

export default function ProgressHUD({ frame, progress }: ProgressHUDProps) {
  const percentage = Math.round(progress * 100);
  const currentStageIndex = stages.reduce((acc, stage, i) => {
    return frame >= stage.frame ? i : acc;
  }, 0);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-3 select-none">
      {/* Vertical progress track */}
      <div className="relative h-40 w-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-full rounded-full bg-gradient-to-b from-[#4fd1c5] to-[#4fd1c5]/30"
          style={{ height: `${percentage}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Stage dots */}
      <div className="flex flex-col gap-3">
        {stages.map((stage, i) => (
          <div key={stage.label} className="relative flex items-center gap-2">
            <div
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                i <= currentStageIndex
                  ? 'bg-[#4fd1c5] shadow-[0_0_6px_#4fd1c5]'
                  : 'bg-white/20'
              }`}
            />
            <AnimatePresence>
              {i === currentStageIndex && (
                <motion.span
                  key="label"
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ duration: 0.3 }}
                  className="absolute right-4 text-[9px] tracking-[0.15em] uppercase text-[#4fd1c5] whitespace-nowrap font-medium"
                >
                  {stage.label}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Frame counter */}
      <div className="text-[9px] tracking-widest text-white/25 font-mono mt-1">
        {String(frame + 1).padStart(3, '0')}/{TOTAL_FRAMES}
      </div>
    </div>
  );
}
