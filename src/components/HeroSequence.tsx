import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'motion/react';
import { animate } from 'animejs';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { HERO_STAGES } from '../data/atrioData';

interface HeroSequenceProps {
  onBookClick: () => void;
}

export function HeroSequence({ onBookClick }: HeroSequenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const badgeDotRef = useRef<HTMLSpanElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    restDelta: 0.0005,
  });

  const drawFrame = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas || imgs.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (width === 0 || height === 0) return;

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const maxIdx = HERO_STAGES.length - 1;
    const clamped = Math.min(Math.max(progress, 0), 1);
    const exactFrame = clamped * maxIdx;
    const idxA = Math.floor(exactFrame);
    const idxB = Math.min(maxIdx, idxA + 1);
    const blend = exactFrame - idxA;

    // Subtle cinematic camera dolly-in across the 5-week transformation
    const zoom = 1 + clamped * 0.04;

    const drawCover = (img: HTMLImageElement | undefined, alpha: number) => {
      if (!img || !img.complete || img.naturalWidth === 0 || alpha <= 0.001) return;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = width / height;
      let drawW = width;
      let drawH = height;
      if (canvasAspect > imgAspect) {
        drawW = width;
        drawH = width / imgAspect;
      } else {
        drawH = height;
        drawW = height * imgAspect;
      }
      drawW *= zoom;
      drawH *= zoom;
      const dx = (width - drawW) / 2;
      const dy = (height - drawH) / 2;

      ctx.globalAlpha = alpha;
      ctx.drawImage(img, dx, dy, drawW, drawH);
    };

    ctx.clearRect(0, 0, width, height);
    drawCover(imgs[idxA], 1);
    if (idxB !== idxA && blend > 0.001) {
      drawCover(imgs[idxB], blend);
    }
    ctx.globalAlpha = 1;
  }, []);

  // Preload all 6 stages and draw initial frame
  useEffect(() => {
    let mounted = true;
    const loaded: HTMLImageElement[] = HERO_STAGES.map((stage, i) => {
      const img = new Image();
      img.src = stage.image;
      img.onload = () => {
        if (mounted && i === 0) {
          drawFrame(smoothProgress.get());
        }
      };
      return img;
    });
    imagesRef.current = loaded;

    const onResize = () => drawFrame(smoothProgress.get());
    window.addEventListener('resize', onResize);
    return () => {
      mounted = false;
      window.removeEventListener('resize', onResize);
    };
  }, [drawFrame, smoothProgress]);

  // Scrub canvas frames on every spring progress tick (60fps video-like scrub)
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    drawFrame(latest);
    const idx = Math.min(
      HERO_STAGES.length - 1,
      Math.max(0, Math.round(latest * (HERO_STAGES.length - 1)))
    );
    setActiveIndex(idx);
  });

  // Anime.js pulse on stage badge change
  useEffect(() => {
    if (!badgeDotRef.current) return;
    animate(badgeDotRef.current, {
      scale: [0.5, 1.35, 1],
      opacity: [0.4, 1],
      duration: 420,
      ease: 'outExpo',
    });
  }, [activeIndex]);

  // Auto-play tour mode
  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % HERO_STAGES.length;
        const container = containerRef.current;
        if (container) {
          const scrollableDistance = container.offsetHeight - window.innerHeight;
          const targetY =
            container.offsetTop +
            (next / (HERO_STAGES.length - 1)) * scrollableDistance;
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }
        return next;
      });
    }, 2200);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  const jumpToStage = (index: number) => {
    setIsAutoPlaying(false);
    const container = containerRef.current;
    if (!container) return;
    const scrollableDistance = container.offsetHeight - window.innerHeight;
    const targetY =
      container.offsetTop +
      (index / (HERO_STAGES.length - 1)) * scrollableDistance;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
    setActiveIndex(index);
  };

  const currentStage = HERO_STAGES[activeIndex];

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-[500vh] bg-[#141414]"
      aria-label="Five-week living room transformation"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* 60fps Video-like Canvas Frame Scrubber */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        {/* Subtle architectural vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/80 via-transparent to-[#141414]/35" />

        {/* Bottom HUD: Left floating glass editorial card + Right PDA-style thumbnail switchers */}
        <div className="absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-4 pb-6 sm:px-8 sm:pb-10 lg:flex-row lg:items-end">
          {/* Lower-left frosted glass editorial story card */}
          <div className="w-full max-w-xl rounded-3xl border border-white/15 bg-[#141414]/55 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-8">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono-tech text-[11px] tracking-wider text-[#EBC32E]">
                <span
                  ref={badgeDotRef}
                  className="h-1.5 w-1.5 rounded-full bg-[#EBC32E]"
                />
                <span>[{currentStage.weekLabel}]</span>
              </div>
              <span className="font-mono-tech text-xs text-white/55 tabular-nums">
                0{currentStage.id} — 0{HERO_STAGES.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentStage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="text-2xl font-semibold leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                  {currentStage.titlePrefix}
                  <span className="font-serif-editorial text-[1.14em] font-normal italic text-[#EBC32E]">
                    {currentStage.titleItalic}
                  </span>
                </h1>

                <p className="mt-2.5 text-sm leading-relaxed text-white/75 sm:text-base">
                  {currentStage.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {currentStage.showCta ? (
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#14181F] shadow-lg transition-colors hover:bg-[#EFEEE9] active:scale-[0.98]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#14181F]" />
                  <span>Book a free visit</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => jumpToStage(activeIndex + 1)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20"
                >
                  <span>Scroll like a video</span>
                  <ArrowDown className="h-4 w-4 text-[#EBC32E]" />
                </button>
              )}

              <a
                href="#studio"
                className="text-sm font-medium text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline"
              >
                ° Discover the studio
              </a>
            </div>
          </div>

          {/* Lower-right Awwwards floating glassmorphic stage thumbnail switcher & Play toggle */}
          <div className="flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-[#141414]/55 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
            <div className="flex items-center gap-1.5 px-1">
              {HERO_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    aria-label={`Jump to ${stage.weekLabel}`}
                    className={`relative h-9 w-9 overflow-hidden rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-[#EBC32E] focus-visible:outline-none ${
                      isActive
                        ? 'border-[#EBC32E] ring-2 ring-[#EBC32E]/40'
                        : 'border-white/20 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={stage.image}
                      alt={stage.weekLabel}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/20"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#EBC32E]" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#EBC32E]" />
                  <span>Play</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
