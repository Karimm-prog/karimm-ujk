import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calculator, RefreshCw, AlertTriangle, CheckCircle, Scale, Leaf, Heart } from "lucide-react";
import ShareButton from "./ShareButton";

interface Question {
  id: number;
  text: string;
  options: {
    label: string;
    points: number;
    plasticKg: number; // estimated yearly plastic footprint added (kg)
    description: string;
  }[];
}

export default function WasteCalculator() {
  const questions: Question[] = [
    {
      id: 1,
      text: "Berapa banyak kantong plastik sekali pakai yang Anda gunakan dalam seminggu?",
      options: [
        { label: "Sama sekali tidak menggunakan (0)", points: 25, plasticKg: 0, description: "Luar biasa! Anda menggunakan reusable bag." },
        { label: "Sedikit (1 - 3 kantong)", points: 18, plasticKg: 1.5, description: "Bagus, tapi masih bisa dikurangi lagi." },
        { label: "Sedang (4 - 7 kantong)", points: 10, plasticKg: 3.5, description: "Cukup tinggi. Cobalah menolak kantong plastik." },
        { label: "Banyak (Lebih dari 7 kantong)", points: 2, plasticKg: 6.8, description: "Sangat tinggi. Kantong plastik butuh ratusan tahun untuk terurai." },
      ],
    },
    {
      id: 2,
      text: "Bagaimana Anda mengelola sisa makanan (sampah organik) di rumah?",
      options: [
        { label: "Selalu habis dimakan / dikomposkan di rumah", points: 25, plasticKg: 0, description: "Hebat! Anda menghindari emisi gas metana di TPA." },
        { label: "Kadang dibuat kompos, kadang langsung dibuang", points: 15, plasticKg: 0, description: "Langkah awal yang baik, mari jadikan kebiasaan rutin." },
        { label: "Semua langsung dibuang ke TPA tanpa dipilah", points: 5, plasticKg: 0, description: "Sampah organik di TPA menghasilkan gas metana yang merusak ozon." },
      ],
    },
    {
      id: 3,
      text: "Apakah Anda terbiasa membawa botol minum (tumblr) sendiri saat bepergian?",
      options: [
        { label: "Selalu membawa setiap hari", points: 20, plasticKg: 0, description: "Mantap! Anda menghemat ratusan botol plastik per tahun." },
        { label: "Kadang-kadang membawa jika ingat", points: 12, plasticKg: 4.8, description: "Sediakan tumblr di tas Anda agar selalu siap sedia." },
        { label: "Jarang / Selalu beli air kemasan botol", points: 2, plasticKg: 12.5, description: "Botol plastik PET adalah salah satu pencemar laut terbesar." },
      ],
    },
    {
      id: 4,
      text: "Seberapa sering Anda memesan makanan online (dengan wadah plastik sekali pakai)?",
      options: [
        { label: "Jarang / Kurang dari sekali seminggu", points: 15, plasticKg: 0.8, description: "Langkah bagus! Memasak sendiri jauh lebih hemat plastik." },
        { label: "Sering (1 - 3 kali seminggu)", points: 8, plasticKg: 4.5, description: "Kemasan pengiriman makanan menghasilkan banyak sampah." },
        { label: "Sangat sering (Lebih dari 4 kali seminggu)", points: 2, plasticKg: 14.2, description: "Dampak plastik dari pembungkus makanan Anda sangat besar." },
      ],
    },
    {
      id: 5,
      text: "Apakah Anda memilah sampah kering (kertas, plastik, kaca) sebelum dibuang?",
      options: [
        { label: "Ya, dipilah dan disetor ke bank sampah/pendaur", points: 15, plasticKg: -5.0, description: "Luar biasa! Anda berpartisipasi dalam ekonomi sirkular." },
        { label: "Kadang dipilah tapi akhirnya disatukan petugas", points: 8, plasticKg: -1.5, description: "Coba hubungi agen daur ulang terdekat untuk penjemputan terpilah." },
        { label: "Tidak pernah memilah sama sekali", points: 2, plasticKg: 0, description: "Sampah tercampur sangat sulit didaur ulang dan langsung menumpuk di TPA." },
      ],
    },
  ];

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [showResult, setShowResult] = useState(false);

  const handleSelectOption = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers(new Array(questions.length).fill(-1));
    setShowResult(false);
  };

  // Calculations
  const calculateTotalScore = () => {
    return answers.reduce((total, optionIndex, questionIdx) => {
      if (optionIndex === -1) return total;
      return total + questions[questionIdx].options[optionIndex].points;
    }, 0);
  };

  const calculatePlasticFootprint = () => {
    const rawKg = answers.reduce((total, optionIndex, questionIdx) => {
      if (optionIndex === -1) return total;
      return total + questions[questionIdx].options[optionIndex].plasticKg;
    }, 0);
    // Ensure it doesn't go below 0
    return Math.max(0, parseFloat(rawKg.toFixed(1)));
  };

  const getScoreVerdict = (score: number) => {
    if (score >= 80) {
      return {
        title: "Pahlawan Hijau Lestari (Eco Hero)",
        style: "text-emerald-700 bg-emerald-50 border-emerald-200",
        icon: <CheckCircle className="w-8 h-8 text-emerald-600" />,
        feedback: "Luar biasa! Gaya hidup Anda sangat mencerminkan prinsip keberlanjutan. Pertahankan dedikasi Anda dan teruslah menjadi inspirasi bagi orang-orang di sekitar Anda untuk beralih ke minim sampah.",
      };
    } else if (score >= 50) {
      return {
        title: "Sahabat Lingkungan (Eco Friend)",
        style: "text-amber-700 bg-amber-50 border-amber-200",
        icon: <Leaf className="w-8 h-8 text-amber-500 animate-pulse" />,
        feedback: "Kerja bagus! Anda sudah melakukan beberapa langkah preventif penting. Namun, masih ada beberapa area kebiasaan yang bisa ditingkatkan untuk meminimalkan dampak sampah plastik secara lebih signifikan.",
      };
    } else {
      return {
        title: "Butuh Perubahan Segera (Eco Novice)",
        style: "text-red-700 bg-red-50 border-red-200",
        icon: <AlertTriangle className="w-8 h-8 text-red-500" />,
        feedback: "Ayo bertindak! Kebiasaan Anda saat ini masih menghasilkan beban sampah plastik yang berat untuk bumi kita. Kabar baiknya, Anda berada di tempat yang tepat untuk belajar dan memulai transformasi hari ini.",
      };
    }
  };

  const score = calculateTotalScore();
  const plasticFootprint = calculatePlasticFootprint();
  const verdict = getScoreVerdict(score);

  // Custom tips based on answers
  const generateTailoredTips = () => {
    const tips: string[] = [];
    if (answers[0] > 1) {
      tips.push("Mulailah meletakkan tas kain lipat (reusable bag) di dalam tas utama, laci motor/mobil, atau gantungan kunci Anda agar tidak lupa saat berbelanja.");
    }
    if (answers[1] === 2) {
      tips.push("Pelajari metode komposting sederhana seperti Takakura atau ember tumpuk untuk mengolah sisa makanan menjadi pupuk organik berguna.");
    }
    if (answers[2] > 0) {
      tips.push("Investasikan pada botol air minum stainless steel berkualitas tinggi yang bisa menjaga suhu air. Bawa botol ini kemanapun Anda pergi.");
    }
    if (answers[3] > 0) {
      tips.push("Saat memesan makanan online, selalu centang opsi 'Tanpa Alat Makan Plastik' dan pilihlah restoran yang berlabel ramah lingkungan jika tersedia.");
    }
    if (answers[4] === 2) {
      tips.push("Gunakan wadah terpisah di dapur untuk mengumpulkan botol plastik, kaleng, dan kardus kering. Kirimkan ke Bank Sampah terdekat atau mitra daur ulang.");
    }
    return tips;
  };

  const currentProgressPercent = ((currentStep + 1) / questions.length) * 100;

  return (
    <section id="waste-calculator" className="py-16 md:py-24 bg-slate-50 border-y border-slate-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Kalkulator Dampak Sampah</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Seberapa Hijaukah Kebiasaan Anda?
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Ukur perkiraan kontribusi sampah plastik tahunan Anda dan dapatkan skor kesadaran ekologi secara instan.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
          {!showResult ? (
            <div className="p-6 sm:p-10">
              {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mb-2">
                  <span>Pertanyaan {currentStep + 1} dari {questions.length}</span>
                  <span>{Math.round(currentProgressPercent)}% Selesai</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-emerald-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${currentProgressPercent}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              {/* Questions Area */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                    {questions[currentStep].text}
                  </h3>

                  <div className="space-y-3">
                    {questions[currentStep].options.map((opt, optIdx) => {
                      const isSelected = answers[currentStep] === optIdx;
                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectOption(optIdx)}
                          className={`w-full text-left p-4 sm:p-5 rounded-2xl border text-sm sm:text-base transition-all flex items-start gap-4 cursor-pointer group ${
                            isSelected
                              ? "border-emerald-500 bg-emerald-50/50 ring-1 ring-emerald-500 text-slate-900"
                              : "border-slate-100 hover:border-slate-300 hover:bg-slate-50/40 text-slate-700"
                          }`}
                          id={`calc-q-${currentStep}-opt-${optIdx}`}
                        >
                          <div
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs ${
                              isSelected
                                ? "border-emerald-500 bg-emerald-500 text-white"
                                : "border-slate-300 group-hover:border-slate-400"
                            }`}
                          >
                            {isSelected && <div className="h-2 w-2 rounded-full bg-white" />}
                          </div>
                          <div>
                            <span className="font-semibold block">{opt.label}</span>
                            <span className="text-xs text-slate-500 mt-1 block">{opt.description}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Controls */}
              <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-100">
                <button
                  onClick={handlePrev}
                  disabled={currentStep === 0}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                    currentStep === 0
                      ? "text-slate-300 cursor-not-allowed"
                      : "text-slate-600 hover:text-slate-800"
                  }`}
                  id="btn-calc-back"
                >
                  Kembali
                </button>

                <button
                  onClick={handleNext}
                  disabled={answers[currentStep] === -1}
                  className={`px-6 py-2.5 rounded-xl text-sm font-semibold text-white shadow-md transition-all flex items-center gap-1.5 cursor-pointer ${
                    answers[currentStep] === -1
                      ? "bg-slate-300 cursor-not-allowed shadow-none"
                      : "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/10"
                  }`}
                  id="btn-calc-next"
                >
                  {currentStep === questions.length - 1 ? "Lihat Hasil" : "Lanjut"}
                </button>
              </div>
            </div>
          ) : (
            /* Results Screen */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="p-6 sm:p-10"
              id="calculator-results"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
                {/* Score Circle & Footprint */}
                <div className="md:col-span-5 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100 pb-6 md:pb-0 md:pr-8 text-center">
                  <div className="relative flex items-center justify-center mb-4">
                    <svg className="w-36 h-36 transform -rotate-95">
                      <circle
                        cx="72"
                        cy="72"
                        r="60"
                        className="text-slate-100"
                        strokeWidth="10"
                        stroke="currentColor"
                        fill="transparent"
                      />
                      <motion.circle
                        cx="72"
                        cy="72"
                        r="60"
                        className="text-emerald-500"
                        strokeWidth="10"
                        strokeDasharray={2 * Math.PI * 60}
                        strokeDashoffset={2 * Math.PI * 60 * (1 - score / 100)}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        initial={{ strokeDashoffset: 2 * Math.PI * 60 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 60 * (1 - score / 100) }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-3xl font-black text-slate-800">{score}</span>
                      <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Eco Score</span>
                    </div>
                  </div>

                  <h4 className="text-lg font-extrabold text-slate-800 mt-2">{verdict.title}</h4>

                  <div className="mt-6 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100/60 w-full flex items-center justify-between">
                    <div className="text-left">
                      <span className="text-xs text-slate-500 block">Jejak Plastik Harian</span>
                      <span className="text-lg font-extrabold text-slate-800">{plasticFootprint} kg <span className="text-xs font-normal text-slate-500">/tahun</span></span>
                    </div>
                    <Scale className="w-5 h-5 text-emerald-600" />
                  </div>
                </div>

                {/* Recommendations and Verdict */}
                <div className="md:col-span-7 flex flex-col justify-between space-y-6">
                  <div className={`p-5 rounded-2xl border ${verdict.style} text-sm flex gap-4 items-start`}>
                    <div className="shrink-0">{verdict.icon}</div>
                    <div>
                      <p className="font-bold mb-1">Analisis Kebiasaan Anda:</p>
                      <p className="leading-relaxed opacity-90">{verdict.feedback}</p>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5">
                      <Heart className="w-4 h-4 text-emerald-500" />
                      Rencana Aksi Personal Anda:
                    </h5>
                    <ul className="space-y-2.5">
                      {generateTailoredTips().map((tip, idx) => (
                        <li key={idx} className="text-xs sm:text-sm text-slate-600 flex items-start gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="leading-normal">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row flex-wrap gap-3">
                    <button
                      onClick={handleReset}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                      id="btn-recalc"
                    >
                      <RefreshCw className="w-4 h-4" />
                      Ulangi Kalkulator
                    </button>
                    <ShareButton
                      variant="accent"
                      title="Bagikan Hasil"
                      shareText={`Saya baru saja mengukur jejak sampah saya! Eco Score saya adalah ${score}/100 dengan predikat "${verdict.title}" dan perkiraan jejak plastik harian ${plasticFootprint} kg/tahun. Yuk uji kebiasaan hijaumu dan ikut menjaga bumi!`}
                      className="flex-1 sm:flex-initial"
                    />
                    <a
                      href="#challenge-board"
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 cursor-pointer text-center"
                    >
                      Mulai 30-Day Challenge
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
