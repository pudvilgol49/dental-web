'use client';

import { useEffect, useRef, useCallback } from 'react';

const TOTAL_FRAMES = 240;
const FRAME_PREFIX = '/frames/ezgif-frame-';

function getFrameUrl(index: number): string {
  const padded = String(index).padStart(3, '0');
  return `${FRAME_PREFIX}${padded}.jpg`;
}

interface ScrollCanvasProps {
  onFrameChange?: (frame: number, progress: number) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export default function ScrollCanvas({ onFrameChange, containerRef }: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const targetFrameRef = useRef<number>(0);
  const loadedCountRef = useRef<number>(0);
  const isDrawingRef = useRef<boolean>(false);

  // Draw a specific frame onto canvas
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) {
      // Fill with bg color while waiting
      ctx.fillStyle = '#0a0c0f';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Cover-fit: maintain aspect ratio, fill entire canvas
    const scale = Math.max(cw / iw, ch / ih);
    const sw = iw * scale;
    const sh = ih * scale;
    const sx = (cw - sw) / 2;
    const sy = (ch - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh);
  }, []);

  // Smooth animation loop with lerp
  const animationLoop = useCallback(() => {
    const current = currentFrameRef.current;
    const target = targetFrameRef.current;

    if (Math.abs(current - target) > 0.5) {
      // Lerp toward target at 0.12 speed for smoothness
      const next = current + (target - current) * 0.12;
      currentFrameRef.current = next;
      const frameIndex = Math.round(next);
      const clampedFrame = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIndex));
      drawFrame(clampedFrame);
    } else {
      currentFrameRef.current = target;
      drawFrame(Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(target))));
    }

    rafRef.current = requestAnimationFrame(animationLoop);
  }, [drawFrame]);

  // Handle canvas resize
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const { innerWidth, innerHeight } = window;
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    drawFrame(Math.round(currentFrameRef.current));
  }, [drawFrame]);

  // Preload all frames
  const preloadFrames = useCallback(() => {
    const loadFrame = (index: number) => {
      const img = new Image();
      img.src = getFrameUrl(index + 1);
      img.onload = () => {
        imagesRef.current[index] = img;
        loadedCountRef.current++;
        // Draw first frame as soon as it's ready
        if (index === 0) {
          drawFrame(0);
        }
      };
      img.onerror = () => {
        loadedCountRef.current++;
      };
      imagesRef.current[index] = img;
    };

    // Load first 10 frames immediately for fast first paint
    for (let i = 0; i < Math.min(10, TOTAL_FRAMES); i++) {
      loadFrame(i);
    }

    // Load rest with a small delay to not block initial render
    setTimeout(() => {
      for (let i = 10; i < TOTAL_FRAMES; i++) {
        loadFrame(i);
      }
    }, 200);
  }, [drawFrame]);

  // Scroll handler
  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const containerHeight = container.offsetHeight;
    const viewportHeight = window.innerHeight;

    // Progress: 0 when top of container hits viewport top, 1 when bottom exits
    const scrolled = -rect.top;
    const scrollable = containerHeight - viewportHeight;
    const progress = Math.max(0, Math.min(1, scrolled / scrollable));

    const targetFrame = Math.round(progress * (TOTAL_FRAMES - 1));
    targetFrameRef.current = targetFrame;

    onFrameChange?.(targetFrame, progress);
  }, [containerRef, onFrameChange]);

  useEffect(() => {
    resizeCanvas();
    preloadFrames();

    // Start animation loop
    rafRef.current = requestAnimationFrame(animationLoop);

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', resizeCanvas, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [animationLoop, handleScroll, preloadFrames, resizeCanvas]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive dental transformation animation"
      role="img"
      className="block w-full h-full"
      style={{
        display: 'block',
        willChange: 'contents',
      }}
    />
  );
}
