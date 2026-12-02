import { motion } from 'framer-motion';
import { nextSession } from '../data/mock';

type Props = {
  mode: 'auto' | 'manuel';
  onMode: (m: 'auto' | 'manuel') => void;
};

export default function SessionCard({ mode, onMode }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      className="rounded-3xl overflow-hidden border border-white/10 bg-[#071a2c]"
    >
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <motion.img
          src={nextSession.image}
          alt="Séance trail en montagne"
          className="w-full h-full object-cover"
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071a2c] via-[#071a2c]/55 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#40E0D0] mb-1">
            Prochaine séance
          </p>
          <h3 className="font-display text-xl sm:text-2xl text-white leading-tight">
            {nextSession.title}
          </h3>
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {[
            { label: 'Date', value: nextSession.date },
            { label: 'Heure', value: nextSession.time },
            { label: 'Durée', value: nextSession.duration },
            { label: 'Intensité', value: nextSession.intensity },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white/[0.04] border border-white/10 px-3 py-2.5"
            >
              <p className="text-[10px] uppercase tracking-wider text-white/40">
                {item.label}
              </p>
              <p className="text-sm text-white font-medium mt-0.5">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        <p className="text-sm text-white/50">{nextSession.place}</p>

        <div className="flex p-1 rounded-2xl bg-black/30 border border-white/10">
          {(
            [
              { id: 'auto', label: 'Mode automatique' },
              { id: 'manuel', label: 'Mode manuel' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onMode(m.id)}
              className="relative flex-1 py-2.5 text-xs sm:text-sm font-medium rounded-xl text-white/70"
            >
              {mode === m.id && (
                <motion.span
                  layoutId="mode-pill"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#007BFF] to-[#40E0D0]"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <span className="relative z-10">{m.label}</span>
            </button>
          ))}
        </div>

        <motion.p
          key={mode}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-white/60 leading-relaxed"
        >
          {mode === 'auto'
            ? 'Le plan de dosage est calculé puis envoyé en Bluetooth basse consommation. La bague exécute seule pendant l’effort.'
            : 'Sans bague : conseils de dosage affichés pour application manuelle avant et pendant la séance.'}
        </motion.p>
      </div>
    </motion.section>
  );
}
