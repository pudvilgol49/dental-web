'use client';

import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';

function FeatureCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-2xl p-6 group hover:border-[#4fd1c5]/20 transition-all duration-500 relative overflow-hidden"
    >
      {/* Hover gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#4fd1c5]/0 to-[#4fd1c5]/0 group-hover:from-[#4fd1c5]/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />

      <div className="relative z-10">
        <div className="w-10 h-10 rounded-xl bg-[#4fd1c5]/10 flex items-center justify-center mb-4 group-hover:bg-[#4fd1c5]/20 transition-colors duration-300">
          {icon}
        </div>
        <h3 className="text-sm font-semibold text-white/85 mb-2 tracking-tight">{title}</h3>
        <p className="text-xs text-white/45 leading-relaxed font-light">{description}</p>
      </div>
    </motion.div>
  );
}

export default function CTASection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [rippling, setRippling] = useState(false);
  const [ripplePos, setRipplePos] = useState({ x: 0, y: 0 });

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipplePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setRippling(true);
    setTimeout(() => setRippling(false), 700);
  };

  const features = [
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#4fd1c5]">
          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Pain-Free Technology',
      description: 'Advanced sedation and laser dentistry ensures a comfortable, anxiety-free experience every visit.',
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#4fd1c5]">
          <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" stroke="currentColor" strokeWidth="1.5"/>
        </svg>
      ),
      title: 'Digital Smile Preview',
      description: 'See your perfect smile before treatment begins using our AI-powered smile design simulation.',
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#4fd1c5]">
          <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Advanced Diagnostics',
      description: '3D cone beam CT scanning and intraoral cameras reveal what standard X-rays miss.',
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-[#4fd1c5]">
          <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      title: 'Holistic Approach',
      description: 'We treat the whole patient — from preventive care and nutrition to aesthetic perfection.',
    },
  ];

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative bg-[#0a0c0f] pb-32 pt-24 overflow-hidden"
      aria-label="Book a consultation"
    >
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="orb-glow w-[800px] h-[800px] bg-[#4fd1c5]/4 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ animation: 'ambient-pulse 8s ease-in-out infinite' }} />
      </div>

      {/* Horizontal rule */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-24 origin-left"
      />

      <div className="max-w-6xl mx-auto px-6 md:px-12">

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} delay={i * 0.1} />
          ))}
        </div>

        {/* Main CTA block */}
        <div className="text-center max-w-3xl mx-auto">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="inline-flex items-center gap-3 mb-8"
          >
            <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#4fd1c5]" />
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#4fd1c5] font-medium">
              Begin Your Journey
            </span>
            <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#4fd1c5]" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-6"
          >
            <span className="text-white/90">Experience </span>
            <span className="text-gradient">Next-Generation</span>
            <br />
            <span className="text-white/90">Dental Care</span>
          </motion.h2>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="text-base text-white/45 font-light leading-relaxed mb-12 max-w-xl mx-auto"
          >
            Your first consultation is a comprehensive oral health assessment,
            digital smile preview, and a personalized treatment roadmap — completely complimentary.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              id="book-consultation-btn"
              onClick={handleButtonClick}
              className="relative overflow-hidden group px-10 py-4 bg-[#4fd1c5] text-[#0a0c0f] rounded-full text-sm font-semibold tracking-[0.05em] hover:shadow-[0_0_40px_rgba(79,209,197,0.4)] transition-all duration-500 hover:scale-105 active:scale-95"
              aria-label="Book your free consultation"
            >
              {/* Ripple */}
              {rippling && (
                <span
                  className="absolute rounded-full bg-white/30 w-4 h-4 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  style={{
                    left: ripplePos.x,
                    top: ripplePos.y,
                    animation: 'ripple 0.7s ease-out forwards',
                  }}
                />
              )}
              {/* Shimmer */}
              <span className="absolute inset-0 shimmer rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center gap-2.5">
                Book Your Free Consultation
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button>

            <a
              href="tel:+1234567890"
              id="call-now-link"
              className="px-8 py-4 glass rounded-full text-sm font-medium text-white/60 hover:text-white/90 hover:border-white/20 transition-all duration-300 tracking-wide"
            >
              Or call +1 (234) 567-890
            </a>
          </motion.div>
        </div>

        {/* Trust signals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-20"
        >
          {[
            '⭐ 4.9/5 Google Rating',
            '🏆 Best Dental Practice 2024',
            '🔬 ISO-Certified Technology',
            '🌿 Eco-Friendly Practice',
          ].map((badge) => (
            <span
              key={badge}
              className="text-xs text-white/30 tracking-wide font-medium"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Footer strip */}
      <div className="mt-24 border-t border-white/5 pt-8 px-6 md:px-12 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#4fd1c5] to-[#4fd1c5]/40 shadow-[0_0_12px_rgba(79,209,197,0.3)]" />
          <span className="text-xs font-semibold tracking-tight text-white/50">
            Oraluxe Dental Studio
          </span>
        </div>
        <p className="text-[10px] text-white/20 tracking-widest">
          © 2025 Oraluxe. All rights reserved.
        </p>
        <div className="flex gap-6">
          {['Privacy', 'Terms', 'Accessibility'].map((link) => (
            <a
              key={link}
              href="#"
              className="text-[10px] text-white/25 hover:text-white/50 transition-colors tracking-widest uppercase"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
