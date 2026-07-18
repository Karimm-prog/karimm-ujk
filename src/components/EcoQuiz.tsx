import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, CheckCircle, XCircle, RefreshCw, Award, ChevronRight, HelpCircle, Sparkles } from "lucide-react";
import { QuizQuestion } from "../types";
import ShareButton from "./ShareButton";

export default function EcoQuiz() {
  const quizQuestions: QuizQuestion[] = [
    {
      id: 1,
      question: "Jenis sampah apa yang paling banyak mendominasi dan menumpuk di TPA Indonesia menurut data resmi KLHK?",
      options: [
        "Sampah plastik sekali pakai",
        "Sampah kertas dan kardus perkantoran",
        "Sampah sisa makanan (organik)",
        "Sampah kain dan limbah tekstil mode cepat"
      ],
      correctIndex: 2,
      explanation: "Menurut data Kementerian Lingkungan Hidup dan Kehutanan (KLHK), sekitar 50-60% komposisi sampah nasional Indonesia didominasi oleh sampah organik/sisa makanan. Sampah ini jika menumpuk anaerob di TPA akan melepaskan gas metana berbahaya."
    },
    {
      id: 2,
      question: "Berapa lama rata-rata waktu yang dibutuhkan oleh sebuah botol plastik minum (PET) untuk hancur dan terurai di alam?",
      options: [
        "Sekitar 10 sampai 50 tahun",
        "Sekitar 100 sampai 200 tahun",
        "Sekitar 450 sampai 500 tahun",
        "Dapat hancur sempurna hanya dalam 5 tahun"
      ],
      correctIndex: 2,
      explanation: "Botol plastik PET memerlukan waktu sekitar 450 hingga 500 tahun untuk hancur. Bahkan setelah ratusan tahun, plastik tidak terurai hayati melainkan pecah menjadi mikroplastik berbahaya yang mencemari tanah dan laut."
    },
    {
      id: 3,
      question: "Manakah dari pilihan di bawah ini yang paling mencerminkan penerapan taktis prinsip utama 'Refuse' (Menolak)?",
      options: [
        "Membuat kerajinan tangan tas belanja dari kemasan saset bekas",
        "Secara proaktif mengatakan 'tanpa sedotan plastik' saat membeli jus",
        "Membawa botol minum tumblr sendiri saat berolahraga pagi",
        "Mengumpulkan botol plastik untuk disetorkan ke bank sampah"
      ],
      correctIndex: 1,
      explanation: "Prinsip 'Refuse' adalah menghentikan masuknya sampah baru dengan menolak penawaran barang sekali pakai sebelum berada di tangan kita. Mengatakan 'tanpa sedotan' secara aktif memangkas sampah dari sumbernya hulu."
    },
    {
      id: 4,
      question: "Gas rumah kaca pembakar atmosfer apa yang dilepaskan oleh tumpukan sisa makanan yang membusuk tanpa udara di TPA?",
      options: [
        "Gas Metana (CH4)",
        "Gas Karbondioksida (CO2)",
        "Gas Nitrogen Monoksida (N2O)",
        "Uap Air Bersih"
      ],
      correctIndex: 0,
      explanation: "Ketika sampah makanan organik tertumpuk erat di TPA tanpa aliran oksigen (anaerob), bakteri menghasilkan Gas Metana (CH4). Gas metana ini memiliki daya merusak ozon dan menangkap panas bumi hingga 25-30 kali lebih kuat dibanding CO2."
    },
    {
      id: 5,
      question: "Pada kode segitiga daur ulang plastik nomor 1 sampai 7, nomor manakah yang merujuk pada jenis plastik PET (sekali pakai saja)?",
      options: [
        "Nomor 1 (PETE / PET)",
        "Nomor 2 (HDPE)",
        "Nomor 5 (PP)",
        "Nomor 7 (Other)"
      ],
      correctIndex: 0,
      explanation: "Nomor 1 melambangkan Polyethylene Terephthalate (PET/PETE), jenis plastik sekali pakai yang paling umum digunakan untuk botol air mineral. Menggunakannya berulang kali sangat berisiko karena dapat melarutkan zat kimia berbahaya."
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showScoreCard, setShowScoreCard] = useState(false);

  const handleSelectOption = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOpt(optIdx);
    setIsAnswered(true);

    if (optIdx === quizQuestions[currentIdx].correctIndex) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOpt(null);
    setIsAnswered(false);

    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setShowScoreCard(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setShowScoreCard(false);
  };

  const getQuizVerdict = () => {
    const total = quizQuestions.length;
    const finalScore = (score / total) * 100;
    if (finalScore === 100) {
      return {
        title: "Master Ekologi Sejati 🌟",
        desc: "Luar biasa sempurna! Anda memahami isu lingkungan dan gaya hidup zero waste dengan sangat matang. Anda siap mengedukasi lingkungan sekitar!",
        bg: "from-emerald-500 to-teal-600 text-white"
      };
    } else if (finalScore >= 60) {
      return {
        title: "Sahabat Lingkungan Berpengetahuan 🌱",
        desc: "Kerja bagus! Pemahaman ekologi Anda sudah cukup kuat. Lanjutkan membaca artikel di Edu-Hub kami untuk menyempurnakan wawasan Anda.",
        bg: "from-emerald-50 to-teal-50 text-emerald-950 border border-emerald-100"
      };
    } else {
      return {
        title: "Pemula Peduli Bumi 🌎",
        desc: "Langkah awal yang baik! Bumi butuh lebih banyak orang yang peduli. Pelajari setiap penjelasan kuis di atas untuk memperdalam pemahaman aksi harian Anda.",
        bg: "from-amber-50 to-orange-50 text-amber-955 border border-amber-100"
      };
    }
  };

  const verdict = getQuizVerdict();
  const currentQuestion = quizQuestions[currentIdx];

  return (
    <section id="eco-quiz" className="py-16 md:py-24 bg-slate-50 border-y border-slate-100">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        
        {/* Title quiz */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Kuis Edukasi Ekologi</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Uji Wawasan Keberlanjutan Anda
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Asah otak dengan trivia praktis seputar penanganan sampah, siklus plastik, dan ketahanan pangan untuk menguji seberapa dalam wawasan ekologi Anda.
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/40 overflow-hidden">
          {!showScoreCard ? (
            /* Active Quiz Interface */
            <div className="p-6 sm:p-10">
              
              {/* Question Header Status */}
              <div className="flex justify-between items-center mb-6">
                <span className="text-xs font-bold text-slate-400 font-mono">SOAL {currentIdx + 1} DARI {quizQuestions.length}</span>
                <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-500 animate-pulse" />
                  Skor: {score}
                </span>
              </div>

              {/* Quiz Slide Wrapper */}
              <div className="space-y-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {currentQuestion.question}
                </h3>

                {/* Grid of options */}
                <div className="grid grid-cols-1 gap-3">
                  {currentQuestion.options.map((opt, optIdx) => {
                    const isSelected = selectedOpt === optIdx;
                    const isCorrect = optIdx === currentQuestion.correctIndex;
                    
                    let buttonStyle = "border-slate-100 hover:border-slate-300 hover:bg-slate-50/40 text-slate-700";
                    let icon = null;

                    if (isAnswered) {
                      if (isCorrect) {
                        buttonStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500";
                        icon = <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />;
                      } else if (isSelected) {
                        buttonStyle = "border-red-500 bg-red-50 text-red-950 ring-1 ring-red-500";
                        icon = <XCircle className="w-5 h-5 text-red-600 shrink-0" />;
                      } else {
                        buttonStyle = "border-slate-100 text-slate-400 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(optIdx)}
                        className={`w-full text-left p-4 sm:p-5 rounded-2xl border text-sm sm:text-base font-semibold transition-all flex items-center justify-between gap-4 ${
                          !isAnswered ? "cursor-pointer active:scale-[0.99]" : "cursor-default"
                        } ${buttonStyle}`}
                        id={`quiz-q-${currentIdx}-opt-${optIdx}`}
                      >
                        <span className="leading-normal">{opt}</span>
                        {icon}
                      </button>
                    );
                  })}
                </div>

                {/* Answer Explanation Panel (AnimatePresence) */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 mt-6"
                      id="quiz-explanation-box"
                    >
                      <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        Penjelasan Ilmiah:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Navigation */}
                {isAnswered && (
                  <div className="flex justify-end pt-4 border-t border-slate-100">
                    <button
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/10 cursor-pointer"
                      id="btn-quiz-next"
                    >
                      {currentIdx === quizQuestions.length - 1 ? "Selesaikan Kuis" : "Soal Berikutnya"}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

            </div>
          ) : (
            /* Quiz Score Card */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="p-6 sm:p-10 text-center space-y-8"
              id="quiz-score-card"
            >
              <div className="max-w-md mx-auto space-y-6">
                <div className="p-4 bg-emerald-100 rounded-3xl w-16 h-16 flex items-center justify-center mx-auto shadow-inner text-emerald-700">
                  <Award className="w-8 h-8 stroke-[2.5]" />
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-widest text-slate-400 uppercase">Kuis Selesai!</h4>
                  <span className="text-5xl font-black text-slate-900 tracking-tight block mt-1">
                    {score * 20} <span className="text-lg font-semibold text-slate-400">/ 100 Poin</span>
                  </span>
                </div>

                <div className={`p-6 rounded-3xl text-center space-y-2 ${verdict.bg}`}>
                  <h5 className="font-bold text-lg">{verdict.title}</h5>
                  <p className="text-xs sm:text-sm leading-relaxed opacity-95">{verdict.desc}</p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
                  <button
                    onClick={handleRestartQuiz}
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    id="btn-quiz-restart"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Ulangi Kuis
                  </button>
                  <ShareButton
                    variant="accent"
                    title="Bagikan Skor"
                    shareText={`Saya baru saja menyelesaikan Kuis Edukasi Ekologi dan mendapatkan skor ${score * 20}/100! Saya berpredikat "${verdict.title}". Yuk uji seberapa dalam wawasan keberlanjutanmu dan ikut jaga bumi!`}
                    className="flex-1 sm:flex-initial"
                  />
                  <a
                    href="#education-hub"
                    className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                  >
                    Pelajari Materi Keberlanjutan
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
