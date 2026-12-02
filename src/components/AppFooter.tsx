import { motion } from 'framer-motion';
import { socialLinks } from '../data/mock';

export default function AppFooter() {
  return (
    <footer className="relative mt-10 border-t border-white/10 bg-[#020b14]">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#40E0D0] to-transparent" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-white mb-2">RingDose</p>
          <p className="text-sm text-white/55 leading-relaxed max-w-xs">
            La bague auto-doseur qui pilote votre nutrition d&apos;effort sans
            téléphone pendant la course.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#40E0D0] mb-3">
            Légal
          </p>
          <ul className="space-y-2">
            {['Mentions légales', 'Confidentialité', 'Conditions'].map(
              (item) => (
                <li key={item}>
                  <motion.a
                    href="#accueil"
                    whileHover={{ x: 4, color: '#40E0D0' }}
                    className="text-sm text-white/60 inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              )
            )}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#40E0D0] mb-3">
            Réseaux
          </p>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map((s) => (
              <motion.a
                key={s.id}
                href="#accueil"
                whileHover={{ y: -3, scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="px-4 py-2 rounded-full border border-white/15 text-sm text-white/80 hover:border-[#40E0D0]/60 hover:bg-[#40E0D0]/10 transition-colors"
              >
                {s.label}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 px-4 py-4 text-center text-xs text-white/35">
        © 2026 RingDose — Démo visuelle · Stockage local · BLE GATT
      </div>
    </footer>
  );
}
