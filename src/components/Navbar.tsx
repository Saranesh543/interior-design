import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { id: 'studio', label: 'Studio', href: '#studio' },
  { id: 'materials', label: 'Materials', href: '#materials' },
  { id: 'process', label: 'Process', href: '#process' },
  { id: 'projects', label: 'Works', href: '#projects' },
];

export function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        {/* Left corner floating glass wordmark */}
        <a
          href="#top"
          className="pointer-events-auto inline-flex h-11 items-center gap-2.5 rounded-full border border-white/15 bg-[#141414]/55 px-5 text-sm font-semibold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur-2xl transition-opacity hover:opacity-90"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#EBC32E] shadow-[0_0_10px_rgba(235,195,46,0.75)]" />
          <span>Atrio</span>
        </a>

        {/* Center floating glass pill navigation */}
        <nav
          className="pointer-events-auto hidden h-11 items-center gap-1 rounded-full border border-white/15 bg-[#141414]/55 px-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur-2xl md:flex"
          aria-label="Primary"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-white/70 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="floating-nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/12 backdrop-blur-md"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right corner floating CTA + menu trigger */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden h-11 items-center rounded-full bg-[#EBC32E] px-5 text-xs font-semibold text-[#14181F] shadow-[0_8px_24px_rgba(235,195,46,0.3)] transition-colors hover:bg-[#f2ce46] active:scale-[0.98] sm:inline-flex"
          >
            Book a free visit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#141414]/55 text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_12px_32px_rgba(0,0,0,0.4)] backdrop-blur-2xl transition-colors hover:bg-white/15 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="pointer-events-auto mx-auto mt-3 max-w-md rounded-3xl border border-white/15 bg-[#141414]/85 p-5 shadow-2xl backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 w-full rounded-full bg-[#EBC32E] px-5 py-3 text-center text-sm font-semibold text-[#14181F]"
            >
              Book a free visit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
