import { motion } from 'framer-motion';
import { bleStatus } from '../data/mock';

export default function BleStatus() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.55 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a2740] via-[#071a2c] to-[#04121f] p-5 sm:p-6"
    >
      <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#00C9FF]/15 blur-3xl" />
      <div className="absolute -left-8 bottom-0 w-32 h-32 rounded-full bg-[#40E0D0]/10 blur-3xl" />

      <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="relative w-20 h-20 mx-auto sm:mx-0 shrink-0">
          <motion.span
            className="absolute inset-0 rounded-full border border-[#40E0D0]/40"
            animate={{ scale: [1, 1.25, 1], opacity: [0.7, 0, 0.7] }}
            transition={{ duration: 2.4, repeat: Infinity }}
          />
          <motion.span
            className="absolute inset-2 rounded-full border border-[#00C9FF]/50"
            animate={{ scale: [1, 1.18, 1], opacity: [0.8, 0.1, 0.8] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 0.3 }}
          />
          <div className="absolute inset-4 rounded-full bg-gradient-to-br from-[#007BFF] to-[#40E0D0] flex items-center justify-center shadow-[0_0_30px_rgba(0,201,255,0.45)]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M7 7l10 10M17 7L7 17"
                stroke="#04121f"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                d="M12 3v18"
                stroke="#04121f"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <p className="text-xs uppercase tracking-[0.2em] text-[#7dd3fc] mb-1">
            Connexion BLE
          </p>
          <h3 className="font-display text-xl sm:text-2xl text-white mb-1">
            {bleStatus.ringName}
          </h3>
          <p className="text-sm text-white/55">
            Dernière sync {bleStatus.lastSync} · Envoi du plan prêt
          </p>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-center gap-3">
          <div className="px-3 py-1.5 rounded-full bg-[#40E0D0]/15 border border-[#40E0D0]/40 text-[#40E0D0] text-xs font-semibold">
            Connectée
          </div>
          <div className="w-full sm:w-36">
            <div className="flex justify-between text-[11px] text-white/50 mb-1">
              <span>Batterie</span>
              <span>{bleStatus.battery} %</span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${bleStatus.battery}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0]"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
