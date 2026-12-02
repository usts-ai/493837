import { motion } from 'framer-motion';
import { dosagePlan } from '../data/mock';

const maxCarbs = Math.max(...dosagePlan.map((d) => d.carbs));

export default function DosageChart() {
  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between gap-2 sm:gap-3 h-44 sm:h-52 px-1">
        {dosagePlan.map((d, i) => {
          const h = (d.carbs / maxCarbs) * 100;
          return (
            <div
              key={d.slot}
              className="flex-1 flex flex-col items-center gap-2 h-full justify-end"
            >
              <motion.span
                initial={{ opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="text-[10px] sm:text-xs text-[#7dd3fc] font-semibold"
              >
                {d.carbs}g
              </motion.span>
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ scaleX: 1.08 }}
                className="w-full max-w-[52px] rounded-t-2xl bg-gradient-to-t from-[#007BFF] via-[#00C9FF] to-[#92FE9D] shadow-[0_0_20px_rgba(0,201,255,0.25)] origin-bottom cursor-pointer"
              />
              <span className="text-[9px] sm:text-[10px] text-white/45 text-center leading-tight">
                {d.slot}
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid gap-2">
        {dosagePlan.map((d, i) => (
          <motion.div
            key={`row-${d.slot}`}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 * i }}
            whileHover={{
              backgroundColor: 'rgba(64,224,208,0.08)',
              borderColor: 'rgba(64,224,208,0.35)',
            }}
            className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-3"
          >
            <div>
              <p className="text-sm text-white font-medium">{d.slot}</p>
              <p className="text-xs text-white/45">{d.frequency}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-[#40E0D0] font-semibold">
                {d.powder} g
              </p>
              <p className="text-[11px] text-white/40">poudre</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
