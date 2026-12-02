import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/mock';

type Props = {
  active: string;
  onNavigate: (id: string) => void;
};

export default function AppHeader({ active, onNavigate }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#04121f]/80 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => onNavigate('accueil')}
          className="flex items-center gap-2.5 group"
        >
          <span className="relative w-9 h-9 rounded-2xl bg-gradient-to-br from-[#00C9FF] to-[#40E0D0] flex items-center justify-center shadow-[0_0_24px_rgba(64,224,208,0.45)]">
            <span className="w-4 h-4 rounded-full border-2 border-[#04121f] border-t-transparent animate-spin-slow" />
          </span>
          <span className="text-left">
            <span className="block font-display text-lg leading-none tracking-tight text-white group-hover:text-[#40E0D0] transition-colors">
              RingDose
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#7dd3fc]/80">
              Dosage autonome
            </span>
          </span>
        </motion.button>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className="relative px-3.5 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors"
            >
              {link.label}
              {active === link.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/10 border border-white/15 -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.04 }}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#007BFF]/20 border border-[#00C9FF]/30"
          >
            <span className="w-2 h-2 rounded-full bg-[#40E0D0] animate-pulse" />
            <span className="text-xs text-[#7dd3fc]">BLE actif</span>
          </motion.div>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-1.5"
          >
            <span
              className={`block w-4 h-0.5 bg-white transition-transform ${open ? 'translate-y-1 rotate-45' : ''}`}
            />
            <span
              className={`block w-4 h-0.5 bg-white transition-opacity ${open ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-4 h-0.5 bg-white transition-transform ${open ? '-translate-y-1 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#04121f]/95"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => {
                    onNavigate(link.id);
                    setOpen(false);
                  }}
                  className={`text-left px-4 py-3 rounded-xl text-sm ${
                    active === link.id
                      ? 'bg-gradient-to-r from-[#007BFF]/40 to-[#40E0D0]/20 text-white'
                      : 'text-white/70 hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
