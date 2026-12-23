import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { animate, stagger } from 'animejs';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSequence } from './components/HeroSequence';
import { ContactSection } from './components/ContactSection';
import { DetailModal } from './components/DetailModal';
import {
  MATERIALS,
  PROCESS_STEPS,
  RECENT_PROJECTS,
  STUDIO_STATS,
  TESTIMONIALS,
  type MaterialItem,
  type ProjectItem,
} from './data/atrioData';

type ModalSelection =
  | { type: 'material'; item: MaterialItem }
  | { type: 'project'; item: ProjectItem }
  | null;

export function App() {
  const [modalSelection, setModalSelection] = useState<ModalSelection>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const studioRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLElement>(null);
  const statsAnimatedRef = useRef(false);
  const processAnimatedRef = useRef(false);

  // Lenis weighted inertia smooth scroll (Awwwards standard)
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Studio photo parallax
  const { scrollYProgress: studioProgress } = useScroll({
    target: studioRef,
    offset: ['start end', 'end start'],
  });
  const studioImageY = useTransform(studioProgress, [0, 1], [-22, 22]);

  // Anime.js stat counter & row stagger when #studio enters view
  useEffect(() => {
    const el = studioRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || statsAnimatedRef.current) return;
        statsAnimatedRef.current = true;

        animate('.studio-stat-row', {
          opacity: [0, 1],
          translateY: [18, 0],
          delay: stagger(110),
          duration: 550,
          ease: 'outExpo',
        });

        const targets = [
          { selector: '[data-stat-idx="0"]', end: 340, suffix: '' },
          { selector: '[data-stat-idx="1"]', end: 5, suffix: ' weeks' },
          { selector: '[data-stat-idx="2"]', end: 10, suffix: ' years' },
        ];

        targets.forEach(({ selector, end, suffix }) => {
          const node = el.querySelector(selector);
          if (!node) return;
          const counter = { val: 0 };
          animate(counter, {
            val: end,
            duration: 1100,
            ease: 'outExpo',
            onUpdate: () => {
              node.textContent = `${Math.round(counter.val)}${suffix}`;
            },
          });
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Anime.js staggered hairline rows when #process enters view
  useEffect(() => {
    const el = processRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || processAnimatedRef.current) return;
        processAnimatedRef.current = true;

        animate('.process-row-item', {
          opacity: [0, 1],
          translateY: [20, 0],
          delay: stagger(100),
          duration: 550,
          ease: 'outExpo',
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar onBookClick={scrollToContact} />

      <main>
        {/* 1. Video-like 60fps Canvas Scrubber Hero */}
        <HeroSequence onBookClick={scrollToContact} />

        {/* 2. Studio Intro on Warm Architectural Limestone (#EFEEE9) */}
        <section
          id="studio"
          ref={studioRef}
          className="bg-[#EFEEE9] py-24 text-[#14181F] sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left 35%: Sticky bracketed label + editorial heading */}
              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <p className="font-mono-tech text-xs tracking-widest text-[#14181F]/55">
                  [01 / THE STUDIO]
                </p>
                <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
                  Designers, carpenters and electricians{' '}
                  <span className="font-serif-editorial text-[1.12em] font-normal italic">
                    on one team.
                  </span>
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-[#14181F]/70">
                  Most living rooms stall between an architect&apos;s drawing and
                  three separate contractors. Atrio keeps design, millwork,
                  electricals, and styling under one roof—so your room finishes on
                  the exact date we promise.
                </p>
              </div>

              {/* Right 65%: Parallax studio photo + hairline stat rows */}
              <div className="space-y-10 lg:col-span-7">
                <div className="relative overflow-hidden rounded-3xl border border-[#14181F]/10 bg-[#E5E3DC]">
                  <motion.img
                    style={{ y: studioImageY }}
                    src="/images/studio-team.png"
                    alt="Atrio designer and master carpenter reviewing walnut and fabric samples"
                    className="aspect-[4/3] w-full scale-105 object-cover will-change-transform"
                  />
                  <div className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-[#141414]/65 px-4 py-2 font-mono-tech text-[11px] tracking-wider text-white backdrop-blur-xl">
                    LOWER PAREL STUDIO · BHIWANDI JOINERY
                  </div>
                </div>

                <div className="divide-y divide-[#14181F]/15 border-y border-[#14181F]/15">
                  {STUDIO_STATS.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className="studio-stat-row grid grid-cols-12 items-baseline gap-4 py-6"
                    >
                      <div
                        data-stat-idx={idx}
                        className="col-span-5 text-3xl font-semibold tracking-tight text-[#14181F] tabular-nums sm:col-span-4 sm:text-4xl"
                      >
                        {stat.value}
                      </div>
                      <div className="col-span-7 sm:col-span-8">
                        <p className="text-sm font-semibold text-[#14181F]">
                          {stat.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#14181F]/65">
                          {stat.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Full-width Mustard-Gold Callout Banner */}
        <section className="bg-[#EBC32E] py-16 text-[#14181F] sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-6">
                <h2 className="text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl">
                  You see every piece{' '}
                  <span className="font-serif-editorial text-[1.12em] font-normal italic">
                    before we order it.
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-base leading-relaxed text-[#14181F]/85 sm:text-lg">
                  Before any timber is cut or fabric is ordered, you walk through
                  your exact room in 3D, hold the walnut and linen samples in your
                  own daylight, and approve a single line-item quote with zero
                  surprise add-ons.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 4. Materials Grid on Obsidian (#141414) with Floating Glass Captions */}
        <section id="materials" className="bg-[#141414] py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-tech text-xs tracking-widest text-[#EBC32E]">
                  [02 / MATERIAL PALETTE]
                </p>
                <h2 className="mt-3 max-w-xl text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
                  What your living room{' '}
                  <span className="font-serif-editorial text-[1.12em] font-normal italic text-[#EBC32E]">
                    is made of.
                  </span>
                </h2>
              </div>
              <p className="text-sm text-white/55">
                Select any swatch to inspect origin &amp; 10-year warranty.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {MATERIALS.map((mat, idx) => (
                <motion.button
                  key={mat.id}
                  type="button"
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() =>
                    setModalSelection({ type: 'material', item: mat })
                  }
                  className="group relative overflow-hidden rounded-3xl border border-white/12 bg-[#1D1D1D] text-left shadow-2xl transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#EBC32E] focus-visible:outline-none"
                >
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src={mat.image}
                      alt={mat.name}
                      className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </div>
                  <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/20 bg-[#141414]/65 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-semibold tracking-tight text-white">
                        {mat.name}
                      </h3>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors group-hover:bg-[#EBC32E] group-hover:text-[#14181F]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-white/80">{mat.tagline}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. PDA-Style Dark Hairline-Bordered Interactive Process Rows */}
        <section
          id="process"
          ref={processRef}
          className="border-t border-white/10 bg-[#141414] py-24 sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono-tech text-xs tracking-widest text-[#EBC32E]">
                  [03 / FIVE-WEEK BUILD]
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl">
                  From first visit to{' '}
                  <span className="font-serif-editorial text-[1.12em] font-normal italic text-[#EBC32E]">
                    first evening in.
                  </span>
                </h2>
              </div>

              <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-8">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="process-row-item group grid gap-4 py-7 transition-colors hover:bg-white/[0.02] sm:grid-cols-12 sm:items-baseline sm:px-4"
                  >
                    <div className="font-mono-tech text-sm text-[#EBC32E] tabular-nums sm:col-span-2">
                      {step.number}
                    </div>
                    <div className="sm:col-span-5">
                      <h3 className="text-xl font-medium tracking-tight text-white/75 transition-colors group-hover:text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 font-mono-tech text-[11px] tracking-wider text-white/40">
                        {step.timeline}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-white/55 transition-colors group-hover:text-white/80 sm:col-span-5">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Asymmetric Staggered Selected Works on Warm Limestone (#EFEEE9) */}
        <section
          id="projects"
          className="bg-[#EFEEE9] py-24 text-[#14181F] sm:py-32"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono-tech text-xs tracking-widest text-[#14181F]/55">
                  S E L E C T E D &nbsp; W O R K S
                </p>
                <h2 className="mt-3 text-3xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
                  Recent living{' '}
                  <span className="font-serif-editorial text-[1.12em] font-normal italic">
                    rooms.
                  </span>
                </h2>
              </div>
              <p className="text-sm text-[#14181F]/65">
                Bandra, Powai &amp; Worli — click any residence for scope details.
              </p>
            </div>

            {/* Staggered asymmetric 2-column grid (PDA Architecture rhythm) */}
            <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-12">
              {RECENT_PROJECTS.map((project, idx) => {
                const spanClass =
                  idx === 0
                    ? 'md:col-span-7'
                    : idx === 1
                      ? 'md:col-span-5 md:mt-20'
                      : 'md:col-span-8 md:col-start-3';

                return (
                  <motion.button
                    key={project.id}
                    type="button"
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() =>
                      setModalSelection({ type: 'project', item: project })
                    }
                    className={`group text-left focus-visible:ring-2 focus-visible:ring-[#14181F] focus-visible:outline-none ${spanClass}`}
                  >
                    <div className="overflow-hidden rounded-2xl bg-[#E2E0D8]">
                      <img
                        src={project.image}
                        alt={`${project.neighborhood} — ${project.title}`}
                        className="aspect-[4/3] w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                      />
                    </div>
                    <div className="mt-4 flex items-end justify-between gap-4 border-b border-[#14181F]/15 pb-4">
                      <div>
                        <h3 className="text-xl font-semibold tracking-tight text-[#14181F]">
                          {project.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#14181F]/65">
                          {project.neighborhood} · {project.duration} ·{' '}
                          {project.area}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#14181F]/20 px-3 py-1 font-mono-tech text-[10px] tracking-wider text-[#14181F]/75">
                        {project.category}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. Editorial Testimonial Stage (01 — 03 Counter + Prev/Next) */}
        <section className="bg-[#141414] py-24 text-white sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono-tech text-xs tracking-widest text-[#EBC32E]">
                  [04 / CLIENT NOTES]
                </p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
                  Every Atrio build is handed over on a fixed calendar date with a
                  10-year structural guarantee.
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <span className="font-mono-tech text-xs tracking-wider text-white/75 tabular-nums">
                    0{testimonialIdx + 1} — 0{TESTIMONIALS.length}
                  </span>
                  <div className="flex items-center gap-6 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() =>
                        setTestimonialIdx(
                          (prev) =>
                            (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                        )
                      }
                      className="text-white/60 transition-colors hover:text-white"
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setTestimonialIdx(
                          (prev) => (prev + 1) % TESTIMONIALS.length
                        )
                      }
                      className="text-white/60 transition-colors hover:text-white"
                    >
                      Next
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTestimonial.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="pt-8"
                  >
                    <blockquote className="font-serif-editorial text-2xl leading-snug text-white sm:text-4xl">
                      &ldquo;{activeTestimonial.quote}&rdquo;
                    </blockquote>
                    <div className="mt-8 border-t border-white/10 pt-5 text-sm">
                      <span className="font-semibold text-white">
                        {activeTestimonial.author}
                      </span>
                      <span className="ml-3 text-white/50">
                        {activeTestimonial.location}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Warm Limestone Contact & Free Visit Booking Section */}
        <ContactSection />
      </main>

      {/* 9. Giant 2-Line Dark Architectural Footer */}
      <footer className="bg-[#141414] pb-12 pt-20 text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="max-w-4xl text-3xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            FROM BANDRA TO WORLI,{' '}
            <span className="font-serif-editorial text-[1.1em] font-normal italic text-[#EBC32E]">
              crafting calm living spaces.
            </span>
          </h2>

          <div className="mt-16 grid gap-10 border-t border-white/12 pt-12 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="font-mono-tech text-[11px] tracking-widest text-white/45">
                STUDIO
              </p>
              <p className="mt-3 leading-relaxed text-white/75">
                Unit 4B, Raghuvanshi Mills Compound, Lower Parel, Mumbai 400013
              </p>
            </div>
            <div>
              <p className="font-mono-tech text-[11px] tracking-widest text-white/45">
                EXPLORE
              </p>
              <ul className="mt-3 space-y-2 text-white/75">
                <li>
                  <a href="#studio" className="hover:text-white">
                    The Studio
                  </a>
                </li>
                <li>
                  <a href="#materials" className="hover:text-white">
                    Material Palette
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-white">
                    Five-Week Build
                  </a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-white">
                    Selected Works
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono-tech text-[11px] tracking-widest text-white/45">
                DIRECT
              </p>
              <ul className="mt-3 space-y-2 text-white/75">
                <li>
                  <a href="tel:+912248903140" className="hover:text-white">
                    +91 22 4890 3140
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@atrio.studio" className="hover:text-white">
                    hello@atrio.studio
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-mono-tech text-[11px] tracking-widest text-white/45">
                HOURS
              </p>
              <p className="mt-3 leading-relaxed text-white/75">
                Mon – Sat · 10:00 am – 7:00 pm IST
                <br />
                Site visits across Mumbai by appointment.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Atrio Design &amp; Build Pvt. Ltd.</span>
            <span>340+ Living Rooms · 10-Year Structural Guarantee</span>
          </div>
        </div>
      </footer>

      <DetailModal
        selection={modalSelection}
        onClose={() => setModalSelection(null)}
        onBookSimilar={scrollToContact}
      />
    </div>
  );
}

export default App;
