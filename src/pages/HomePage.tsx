import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import AppHeader from '../components/AppHeader';
import AppFooter from '../components/AppFooter';
import BleStatus from '../components/BleStatus';
import DosageChart from '../components/DosageChart';
import WeatherCard from '../components/WeatherCard';
import AlertBanner from '../components/AlertBanner';
import SessionCard from '../components/SessionCard';
import { athlete, history } from '../data/mock';

export default function HomePage() {
  const [active, setActive] = useState('accueil');
  const [mode, setMode] = useState<'auto' | 'manuel'>('auto');
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 420], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 320], [1, 0.35]);

  const navigate = (id: string) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#020b14] text-white overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 opacity-40">
        <div className="absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] rounded-full bg-[#007BFF]/20 blur-[100px]" />
        <div className="absolute bottom-[10%] right-[-15%] w-[45vw] h-[45vw] rounded-full bg-[#40E0D0]/15 blur-[110px]" />
      </div>

      <AppHeader active={active} onNavigate={navigate} />

      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <section
          id="accueil"
          className="relative pt-6 sm:pt-10 pb-8 sm:pb-14 scroll-mt-24"
        >
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 lg:gap-8 items-stretch">
            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 min-h-[420px] sm:min-h-[520px]">
              <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1502904550040-7534597429ae?w=1400&q=80"
                  alt="Coureur d’endurance au lever du jour"
                  className="w-full h-full object-cover scale-110"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#020b14] via-[#020b14]/55 to-[#020b14]/15" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#020b14]/80 via-transparent to-transparent" />

              <div className="relative z-10 h-full flex flex-col justify-end p-5 sm:p-8">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#40E0D0] mb-3"
                >
                  Nutrition d’effort autonome
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.7 }}
                  className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight max-w-xl"
                >
                  RingDose
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D]">
                    dose. sync. cours.
                  </span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mt-4 max-w-md text-sm sm:text-base text-white/70 leading-relaxed"
                >
                  Préparez votre séance, calculez le plan glucides & électrolytes,
                  envoyez-le à la bague clipsée sur votre gourde. Elle dose seule.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55 }}
                  className="mt-6 flex flex-wrap gap-3"
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('seance')}
                    className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-[#04121f] text-sm font-bold shadow-[0_10px_40px_rgba(0,201,255,0.35)]"
                  >
                    Préparer la séance
                  </motion.button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('plan')}
                    className="px-5 py-3 rounded-2xl border border-white/20 bg-white/5 text-sm font-medium backdrop-blur-md"
                  >
                    Voir le plan
                  </motion.button>
                </motion.div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 }}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={athlete.avatar}
                    alt={athlete.name}
                    className="w-14 h-14 rounded-2xl object-cover border border-white/20"
                  />
                  <div>
                    <p className="font-display text-lg leading-tight">
                      {athlete.name}
                    </p>
                    <p className="text-xs text-white/50">
                      {athlete.sport} · {athlete.level}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Poids', value: `${athlete.weight} kg` },
                    { label: 'Glucides', value: `${athlete.carbsPerScoop} g` },
                    { label: 'Sodium', value: `${athlete.sodiumPerScoop} mg` },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl bg-[#007BFF]/15 border border-[#00C9FF]/20 px-2.5 py-3 text-center"
                    >
                      <p className="text-[10px] uppercase tracking-wider text-white/40">
                        {s.label}
                      </p>
                      <p className="text-sm font-semibold text-[#7dd3fc] mt-1">
                        {s.value}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-xs text-white/45">
                  Produit : {athlete.product}
                </p>
              </motion.div>

              <BleStatus />
            </div>
          </div>
        </section>

        <section id="seance" className="py-8 sm:py-12 scroll-mt-24">
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#40E0D0]">
                Préparation
              </p>
              <h2 className="font-display text-2xl sm:text-3xl mt-1">
                Séance & conditions
              </h2>
            </div>
          </div>
          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-4 sm:gap-5">
            <SessionCard mode={mode} onMode={setMode} />
            <WeatherCard />
          </div>
        </section>

        <section id="plan" className="py-8 sm:py-12 scroll-mt-24">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#0a1f33] to-[#07111b] p-5 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#40E0D0]">
                  Plan de dosage
                </p>
                <h2 className="font-display text-2xl sm:text-3xl mt-1">
                  Tranches & fréquences
                </h2>
                <p className="text-sm text-white/50 mt-2 max-w-lg">
                  Calcul mocké à partir du profil, de l’intensité et de la
                  météo — prêt pour sérialisation BLE compacte.
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-[#40E0D0] text-[#04121f] text-sm font-bold"
              >
                Envoyer à la bague
              </motion.button>
            </div>
            <DosageChart />
          </div>
        </section>

        <section id="historique" className="py-8 sm:py-12 scroll-mt-24">
          <div className="mb-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[#40E0D0]">
              Local
            </p>
            <h2 className="font-display text-2xl sm:text-3xl mt-1">
              Historique des séances
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {history.map((h, i) => (
              <motion.article
                key={h.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl overflow-hidden border border-white/10 bg-[#071a2c]"
              >
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={h.image}
                    alt={h.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071a2c] to-transparent" />
                  <span className="absolute top-3 right-3 text-[10px] px-2.5 py-1 rounded-full bg-black/50 border border-white/20 backdrop-blur-sm">
                    {h.mode}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-xs text-white/40">{h.date}</p>
                  <h3 className="font-display text-lg mt-0.5">{h.title}</h3>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-white/55">{h.distance}</span>
                    <span className="text-[#40E0D0] font-semibold">
                      {h.carbs} g CHO
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="alertes" className="py-8 sm:pb-14 scroll-mt-24">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-5 items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#40E0D0]">
                Notifications
              </p>
              <h2 className="font-display text-2xl sm:text-3xl mt-1 mb-3">
                Alertes & entretien
              </h2>
              <p className="text-sm text-white/50 leading-relaxed mb-5">
                Cartouche, nettoyage et états BLE — tout reste sur le téléphone,
                sans compte cloud en V1.
              </p>
              <div className="rounded-3xl overflow-hidden border border-white/10 h-48 sm:h-56">
                <img
                  src="https://images.unsplash.com/photo-1513593771513-7b58b6c4af38?w=900&q=80"
                  alt="Athlète en pleine course"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <AlertBanner />
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
