'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 600], [0, -60]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0c0f]"
      aria-label="Hero"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="orb-glow w-[700px] h-[700px] bg-[#4fd1c5]/6 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ animation: 'ambient-pulse 6s ease-in-out infinite' }}
        />
        <div
          className="orb-glow w-[300px] h-[300px] bg-rose-900/8 top-1/4 left-1/3"
          style={{ animation: 'ambient-pulse 8s ease-in-out infinite 2s' }}
        />
      </div>

      {/* Noise texture */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      {/* Top nav bar */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
        className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 md:px-16 py-7 z-50"
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4fd1c5] to-[#4fd1c5]/40 shadow-[0_0_20px_rgba(79,209,197,0.4)] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 2.38 1.19 4.47 3 5.74V17c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2.26C17.81 13.47 19 11.38 19 9c0-3.87-3.13-7-7-7z" fill="white"/>
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-tight text-white/90">
            Oraluxe<span className="text-[#4fd1c5]">.</span>
          </span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Technology', 'About', 'Contact'].map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs tracking-[0.08em] text-white/45 hover:text-white/90 transition-colors duration-300 font-medium uppercase"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA nav button */}
        <a
          href="#cta"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-teal text-[11px] tracking-[0.08em] uppercase font-medium text-[#4fd1c5] hover:bg-[#4fd1c5]/10 transition-all duration-300"
        >
          Book Now
        </a>
      </motion.nav>

      {/* Hero content */}
      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="inline-flex items-center gap-3 mb-8"
        >
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#4fd1c5]" />
          <span className="text-[11px] tracking-[0.3em] uppercase text-[#4fd1c5] font-medium">
            Luxury Dental Studio
          </span>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#4fd1c5]" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6"
        >
          <span className="text-white/90 block">Where Science</span>
          <span className="text-gradient block mt-1">Meets Smile</span>
          <span className="text-white/90 block">Design</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base md:text-lg text-white/50 font-light max-w-lg mx-auto leading-relaxed mb-12 tracking-wide"
        >
          Advanced diagnostics, precision treatment,
          <br />and life-changing smile transformations.
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex items-center justify-center gap-8 md:gap-16 mb-16"
        >
          {[
            { value: '15K+', label: 'Patients Treated' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '25+', label: 'Years of Excellence' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-gradient-warm tracking-tight">
                {stat.value}
              </div>
              <div className="text-[10px] tracking-[0.15em] uppercase text-white/35 mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/30 font-medium">
            Scroll to Explore
          </span>
          <div className="scroll-bounce flex flex-col items-center gap-1">
            <div className="w-[1px] h-8 bg-gradient-to-b from-[#4fd1c5]/60 to-transparent" />
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
              <path d="M1 1L5 5L9 1" stroke="rgba(79,209,197,0.6)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom fade to black */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0c0f] to-transparent pointer-events-none" />
    </section>
  );
}
