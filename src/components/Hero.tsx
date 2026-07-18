import { motion } from "motion/react";
import { Leaf, ArrowDown, ChevronRight, BarChart3, Globe, Sparkles } from "lucide-react";

interface HeroProps {
  onStartChallenge: () => void;
  onStartCalculator: () => void;
}

export default function Hero({ onStartChallenge, onStartCalculator }: HeroProps) {
  const stats = [
    {
      value: "64 Juta",
      unit: "Ton / tahun",
      label: "Timbunan sampah nasional di Indonesia",
      icon: <Globe className="w-5 h-5 text-emerald-600" />,
      color: "from-emerald-50 to-teal-50",
    },
    {
      value: "60%",
      unit: "Sisa Makanan",
      label: "Sampah didominasi sisa makanan organik",
      icon: <Leaf className="w-5 h-5 text-amber-600" />,
      color: "from-amber-50 to-orange-50",
    },
    {
      value: "9%",
      unit: "Saja",
      label: "Sampah plastik yang benar-benar didaur ulang",
      icon: <BarChart3 className="w-5 h-5 text-indigo-600" />,
      color: "from-indigo-50 to-blue-50",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-white pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Background Decorative Circles */}
      <div className="absolute top-0 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-emerald-100/30 blur-3xl" />
      <div className="absolute -left-20 top-40 -z-10 h-[300px] w-[300px] rounded-full bg-teal-100/20 blur-2xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/60 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 backdrop-blur-sm sm:text-sm"
              id="hero-tag"
            >
              <Sparkles className="h-3.5 w-3.5 animate-pulse text-emerald-600" />
              <span>Kampanye Indonesia Minim Sampah 2026</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl"
              id="hero-title"
            >
              Ubah Kebiasaan, <br />
              <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Selamatkan Masa Depan
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto lg:mx-0 max-w-2xl text-base text-slate-600 sm:text-lg md:text-xl"
              id="hero-desc"
            >
              Zero Waste Lifestyle bukan tentang menjadi sempurna, melainkan jutaan orang yang mengambil tindakan kecil secara konsisten. Mulai pelajari dampak lingkunganmu dan ikuti tantangan aksi harian kami.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              id="hero-actions"
            >
              <button
                onClick={onStartChallenge}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/10 transition-all hover:bg-emerald-500 hover:shadow-lg hover:shadow-emerald-600/20 active:scale-95 cursor-pointer"
                id="btn-challenge"
              >
                Ikuti Aksi 30-Hari
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={onStartCalculator}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:border-slate-300 active:scale-95 cursor-pointer"
                id="btn-calculator"
              >
                Hitung Sampah Harianmu
              </button>
            </motion.div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative mx-auto max-w-sm lg:max-w-none rounded-3xl border border-emerald-100 bg-white p-6 shadow-2xl shadow-emerald-900/5"
              id="hero-visual"
            >
              {/* Overlapping illustration styled in modern CSS & Tailwind */}
              <div className="relative h-64 sm:h-72 w-full rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex flex-col justify-between p-6 text-white overflow-hidden">
                <div className="absolute top-0 right-0 -mt-8 -mr-8 h-32 w-32 rounded-full bg-white/10 blur-xl" />
                <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-44 w-44 rounded-full bg-emerald-500/30 blur-2xl" />

                <div className="flex justify-between items-start z-10">
                  <div className="p-2.5 rounded-xl bg-white/20 backdrop-blur-md">
                    <Leaf className="w-6 h-6 text-emerald-50" />
                  </div>
                  <span className="text-xs bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full font-medium">
                    #ZeroWasteLife
                  </span>
                </div>

                <div className="space-y-2 z-10">
                  <p className="text-xs text-emerald-100 font-mono tracking-widest uppercase">Gaya Hidup Lestari</p>
                  <p className="text-xl sm:text-2xl font-bold tracking-tight">"Kita tidak mewarisi bumi dari leluhur kita, kita meminjamnya dari anak cucu kita."</p>
                </div>
              </div>

              {/* Float Micro-KPIs */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="rounded-2xl border border-slate-100 p-4 text-center bg-slate-50/50">
                  <p className="text-2xl font-bold text-slate-800">5R</p>
                  <p className="text-xs text-slate-500 font-medium">Prinsip Utama Minim Sampah</p>
                </div>
                <div className="rounded-2xl border border-slate-100 p-4 text-center bg-slate-50/50">
                  <p className="text-2xl font-bold text-emerald-600">30 Hari</p>
                  <p className="text-xs text-slate-500 font-medium">Membangun Kebiasaan</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Fact Stats Band */}
        <div className="mt-16 sm:mt-24">
          <div className="text-center mb-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-700">Mengapa Kita Harus Bertindak Sekarang?</h2>
            <div className="h-1 w-12 bg-emerald-500 mx-auto mt-2 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * idx }}
                className={`flex flex-col justify-between p-6 rounded-2xl border border-slate-100 bg-gradient-to-br ${stat.color} hover:shadow-md transition-shadow duration-300`}
                id={`hero-stat-${idx}`}
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-3xl font-black text-slate-900 tracking-tight">
                    {stat.value}
                    <span className="text-sm font-semibold text-slate-500 ml-1">{stat.unit}</span>
                  </span>
                  <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100/50">
                    {stat.icon}
                  </div>
                </div>
                <p className="text-sm font-medium text-slate-700">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12 sm:mt-16 animate-bounce">
          <button
            onClick={onStartCalculator}
            className="p-2 rounded-full border border-slate-200 text-slate-400 hover:text-emerald-600 hover:border-emerald-300 transition-colors cursor-pointer"
            title="Gulir ke kalkulator"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
