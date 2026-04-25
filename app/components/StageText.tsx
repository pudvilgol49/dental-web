'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

interface StageTextProps {
  frame: number;
  progress: number;
}

const stages = [
  {
    frameStart: 0,
    frameEnd: 40,
    phase: 'Phase 01',
    title: 'The Beginning',
    subtitle: 'Plaque Build-Up',
    body: 'Bacteria accumulate on enamel surfaces daily, forming invisible biofilm that hardens into destructive plaque.',
    align: 'left',
  },
  {
    frameStart: 41,
    frameEnd: 90,
    phase: 'Phase 02',
    title: 'Tartar & Calculus',
    subtitle: 'Hardened Deposits',
    body: 'Unchecked plaque mineralizes into calculus — a substance only professional scaling can safely remove.',
    align: 'right',
  },
  {
    frameStart: 91,
    frameEnd: 140,
    phase: 'Phase 03',
    title: 'Gingivitis',
    subtitle: 'Gum Inflammation',
    body: 'The gum line becomes inflamed, tender, and begins to recede — an early warning signal your smile is at risk.',
    align: 'left',
  },
  {
    frameStart: 141,
    frameEnd: 190,
    phase: 'Phase 04',
    title: 'Cavity & Decay',
    subtitle: 'Structural Damage',
    body: 'Acid erosion penetrates enamel and dentin, creating cavities that compromise the structural integrity of the tooth.',
    align: 'right',
  },
  {
    frameStart: 191,
    frameEnd: 240,
    phase: 'Phase 05',
    title: 'Periodontitis',
    subtitle: 'Advanced Bone Loss',
    body: 'When infection reaches the bone, teeth lose their foundation. Oraluxe precision therapy stops progression and restores your smile.',
    align: 'left',
  },
];

function StageCard({
  stage,
  isVisible,
  align,
}: {
  stage: (typeof stages)[0];
  isVisible: boolean;
  align: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
      animate={
        isVisible
          ? { opacity: 1, y: 0, filter: 'blur(0px)' }
          : { opacity: 0, y: 30, filter: 'blur(8px)' }
      }
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute ${align === 'left' ? 'left-8 md:left-16' : 'right-8 md:right-16'} top-1/2 -translate-y-1/2 max-w-xs md:max-w-sm z-20 pointer-events-none`}
    >
      {/* Glass card */}
      <div className="glass rounded-2xl p-6 md:p-8 relative overflow-hidden">
        {/* Teal accent line */}
        <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#4fd1c5] to-transparent" />

        {/* Phase badge */}
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-[#4fd1c5] shadow-[0_0_8px_#4fd1c5]" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#4fd1c5] font-medium">
            {stage.phase}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white/90 mb-1 leading-tight">
          {stage.title}
        </h3>
        <p className="text-sm font-medium text-[#4fd1c5] mb-3 tracking-wide">
          {stage.subtitle}
        </p>

        {/* Body */}
        <p className="text-sm leading-relaxed text-white/55 font-light">
          {stage.body}
        </p>
      </div>
    </motion.div>
  );
}

export default function StageText({ frame, progress }: StageTextProps) {
  const currentStage = stages.find(
    (s) => frame >= s.frameStart && frame <= s.frameEnd
  );

  return (
    <>
      {stages.map((stage) => (
        <StageCard
          key={stage.phase}
          stage={stage}
          isVisible={frame >= stage.frameStart && frame <= stage.frameEnd}
          align={stage.align}
        />
      ))}
    </>
  );
}
