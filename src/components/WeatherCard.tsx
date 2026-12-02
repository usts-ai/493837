import { motion } from 'framer-motion';
import { weather } from '../data/mock';

export default function WeatherCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0d3a5c]/80 to-[#071a2c] p-5 relative overflow-hidden"
    >
      <div className="absolute right-0 top-0 w-28 h-28 bg-[#00C9FF]/10 blur-2xl rounded-full" />
      <p className="text-xs uppercase tracking-[0.2em] text-[#7dd3fc] mb-3">
        Météo séance
      </p>
      <div className="flex items-end gap-3 mb-3">
        <span className="font-display text-5xl text-white leading-none">
          {weather.temp}°
        </span>
        <span className="text-sm text-white/60 pb-1">{weather.condition}</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-white/5 border border-white/10 px-3 py-2.5">
          <p className="text-[10px] uppercase tracking-wider text-white/40">
            Humidité
          </p>
          <p className="text-lg text-[#40E0D0] font-semibold">
            {weather.humidity} %
          </p>
        </div>
        <div className="rounded-2xl bg-white/5 border border-white/10 px-3 py-2.5">
          <p className="text-[10px] uppercase tracking-wider text-white/40">
            Vent
          </p>
          <p className="text-lg text-[#00C9FF] font-semibold">{weather.wind}</p>
        </div>
      </div>
      <p className="mt-3 text-xs text-white/40">
        Correction manuelle disponible avant envoi à la bague.
      </p>
    </motion.div>
  );
}
