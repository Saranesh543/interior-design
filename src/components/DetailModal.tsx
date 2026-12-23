import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { MaterialItem, ProjectItem } from '../data/atrioData';

type ModalSelection =
  | { type: 'material'; item: MaterialItem }
  | { type: 'project'; item: ProjectItem }
  | null;

interface DetailModalProps {
  selection: ModalSelection;
  onClose: () => void;
  onBookSimilar: () => void;
}

export function DetailModal({
  selection,
  onClose,
  onBookSimilar,
}: DetailModalProps) {
  useEffect(() => {
    if (!selection) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selection, onClose]);

  return (
    <AnimatePresence>
      {selection && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1016]/75 p-4 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/20 bg-[#1A2029]/85 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_30px_80px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#14181F]/65 text-white/85 backdrop-blur-md transition-colors hover:bg-[#14181F] hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid sm:grid-cols-2">
              <div className="aspect-[4/3] sm:aspect-auto sm:h-full">
                <img
                  src={selection.item.image}
                  alt={
                    selection.type === 'material'
                      ? selection.item.name
                      : selection.item.title
                  }
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                {selection.type === 'material' ? (
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EBC32E]">
                      Material Spec
                    </span>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                      {selection.item.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/75">
                      {selection.item.description}
                    </p>

                    <div className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-white/75">
                      <p>
                        <span className="text-white/45">Origin:</span>{' '}
                        {selection.item.origin}
                      </p>
                      <p>
                        <span className="text-white/45">Finish:</span>{' '}
                        {selection.item.finish}
                      </p>
                      <p>
                        <span className="text-white/45">Warranty:</span>{' '}
                        {selection.item.warranty}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {selection.item.specs.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-start gap-2 text-xs text-white/85"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EBC32E]" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#EBC32E]">
                      {selection.item.neighborhood} · {selection.item.duration}{' '}
                      · {selection.item.area}
                    </span>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                      {selection.item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/75">
                      {selection.item.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                      {selection.item.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-white/85"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EBC32E]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBookSimilar();
                  }}
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EBC32E] px-5 py-3 text-sm font-semibold text-[#14181F] transition-colors hover:bg-[#f2ce46]"
                >
                  <span>Book a visit for your room</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
