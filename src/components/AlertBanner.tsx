import { motion } from 'framer-motion';
import { alerts } from '../data/mock';

export default function AlertBanner() {
  return (
    <div className="space-y-3">
      {alerts.map((a, i) => (
        <motion.div
          key={a.id}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.12 }}
          whileHover={{ scale: 1.01 }}
          className={`rounded-2xl border px-4 py-3.5 flex gap-3 items-start ${
            a.type === 'cartouche'
              ? 'border-[#FF6F00]/40 bg-[#FF6F00]/10'
              : 'border-[#00C9FF]/35 bg-[#00C9FF]/10'
          }`}
        >
          <span
            className={`mt-0.5 w-2.5 h-2.5 rounded-full shrink-0 ${
              a.type === 'cartouche'
                ? 'bg-[#FF6F00] animate-pulse'
                : 'bg-[#00C9FF]'
            }`}
          />
          <div>
            <p className="text-sm font-semibold text-white">{a.title}</p>
            <p className="text-xs text-white/55 mt-0.5 leading-relaxed">
              {a.message}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
