'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useCallback, useEffect } from 'react';
import dynamic from 'next/dynamic';

const ScrollCanvas = dynamic(() => import('./ScrollCanvas'), { ssr: false });
const StageText = dynamic(() => import('./StageText'), { ssr: false });
const ProgressHUD = dynamic(() => import('./ProgressHUD'), { ssr: false });

const TOTAL_FRAMES = 240;
// Each "section" of animation gets one viewport-height of scrolling
// 240 frames over ~6 viewports = smooth, filmlike pacing
const SCROLL_MULTIPLIER = 7;

export default function ScrollySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [progress, setProgress] = useState(0);

  const handleFrameChange = useCallback((frame: number, prog: number) => {
    setCurrentFrame(frame);
    setProgress(prog);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Ambient background gradient that shifts with scroll
  const gradientOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.6, 0.6, 0]);

  return (
    <section
      ref={sectionRef}
      style={{ height: `${SCROLL_MULTIPLIER * 100}vh` }}
      className="relative"
      aria-label="Dental transformation story"
    >
      {/* Sticky canvas wrapper */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#0a0c0f]">

        {/* Ambient gradient overlay — reacts to scroll */}
        <motion.div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{ opacity: gradientOpacity }}
        >
          <div className="orb-glow w-[600px] h-[600px] bg-[#4fd1c5]/5 top-1/4 left-1/4 ambient-pulse" />
          <div className="orb-glow w-[400px] h-[400px] bg-rose-900/10 bottom-1/4 right-1/4 ambient-pulse" style={{ animationDelay: '2s' }} />
        </motion.div>

        {/* Canvas renders here */}
        <div className="absolute inset-0 z-10">
          <ScrollCanvas onFrameChange={handleFrameChange} containerRef={sectionRef} />
        </div>

        {/* Top vignette to blend into hero */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0a0c0f] to-transparent z-20 pointer-events-none" />

        {/* Bottom vignette to blend into CTA */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0a0c0f] to-transparent z-20 pointer-events-none" />

        {/* Left/right vignettes for immersion */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#0a0c0f]/60 to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#0a0c0f]/60 to-transparent z-20 pointer-events-none" />

        {/* Stage text overlays */}
        <div className="absolute inset-0 z-30 pointer-events-none">
          <StageText frame={currentFrame} progress={progress} />
        </div>

        {/* Top-center label */}
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30 text-center pointer-events-none">
          <p className="text-[10px] tracking-[0.3em] uppercase text-white/30 font-medium">
            Scroll to Explore Your Oral Health Story
          </p>
        </div>

        {/* Bottom progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/5 z-40">
          <motion.div
            className="h-full bg-gradient-to-r from-transparent via-[#4fd1c5] to-transparent"
            style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
          />
        </div>

        {/* Progress HUD */}
        <ProgressHUD frame={currentFrame} progress={progress} />
      </div>
    </section>
  );
}
