import { useState, useEffect, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Leaf, Trophy, Circle, Award, Info, Trash, Share2, Star } from "lucide-react";
import { ChallengeDay } from "../types";
import ShareButton from "./ShareButton";

export default function ChallengeBoard() {
  const challengeDays: ChallengeDay[] = [
    { day: 1, task: "Bawa Botol Air Sendiri", category: "Reuse", description: "Bawa tumblr isi ulang kemanapun Anda pergi untuk menghindari pembelian air mineral botol plastik sekali pakai." },
    { day: 2, task: "Tolak Sedotan Plastik", category: "Refuse", description: "Saat memesan minuman, katakan secara eksplisit 'tanpa sedotan'. Belilah sedotan stainless/bambu jika benar-benar butuh." },
    { day: 3, task: "Bawa Reusable Bag", category: "Refuse", description: "Gunakan tas kain belanja Anda sendiri saat ke supermarket, minimarket, maupun pasar tradisional." },
    { day: 4, task: "Habiskan Seluruh Makanan", category: "Reduce", description: "Hindari sisa makanan (food waste) dengan mengambil porsi secukupnya dan menghabiskannya sampai bersih." },
    { day: 5, task: "Mulai Memilah Sampah", category: "Recycle", description: "Sediakan dua tempat sampah terpisah di rumah: satu untuk sampah organik dan satu untuk anorganik kering." },
    { day: 6, task: "Bawa Wadah Bekal Jajan", category: "Reuse", description: "Saat membeli jajanan kaki lima atau take-away, bawa kotak makan reusable Anda sendiri dari rumah." },
    { day: 7, task: "Ganti Tisu dengan Kain", category: "Reduce", description: "Gunakan saputangan atau lap kain micro-fiber untuk membersihkan tumpahan daripada memakai tisu sekali pakai." },
    { day: 8, task: "Kumpulkan Sampah Organik", category: "Rot", description: "Kumpulkan kulit buah dan sisa sayuran mentah hari ini untuk dijadikan calon pupuk kompos." },
    { day: 9, task: "Tolak Alat Makan Plastik", category: "Refuse", description: "Tolak sendok, garpu, dan pisau plastik sekali pakai saat memesan makanan online atau take-away." },
    { day: 10, task: "Beralih ke Sikat Gigi Bambu", category: "Reduce", description: "Sikat gigi plastik tidak bisa terurai. Gantilah dengan sikat gigi bambu yang gagangnya bisa dikomposkan." },
    { day: 11, task: "Gunakan Sabun Batang", category: "Reduce", description: "Sabun batang menghasilkan sampah kemasan yang jauh lebih minim dibandingkan sabun cair botolan plastik." },
    { day: 12, task: "Hindari Produk Kemasan Saset", category: "Refuse", description: "Saset multilapis sangat sulit didaur ulang. Belilah produk ukuran besar (bulk) dibanding kemasan kecil saset." },
    { day: 13, task: "Lakukan Audit Sampah", category: "Reduce", description: "Cek tong sampah Anda hari ini. Identifikasi sampah apa yang paling dominan dan pikirkan alternatif pengurangannya." },
    { day: 14, task: "Belanja di Pasar Tradisional", category: "Reuse", description: "Beli sayur, bumbu, dan buah di pasar tradisional karena mereka jarang memberikan pembungkus plastik ketat." },
    { day: 15, task: "Cari Bank Sampah Terdekat", category: "Recycle", description: "Gunakan peta online untuk mencari lokasi Bank Sampah atau drop-off point daur ulang terdekat dari rumah Anda." },
    { day: 16, task: "Perbaiki Barang Rusak", category: "Reuse", description: "Jangan langsung membuang barang rusak. Jahit baju robek, atau lem sepatu menganga demi memperpanjang umur pakainya." },
    { day: 17, task: "Sumbangkan Pakaian Bekas", category: "Reuse", description: "Sortir lemari pakaian Anda. Donasikan baju layak pakai ke yayasan sosial daripada menumpuknya menjadi limbah tekstil." },
    { day: 18, task: "Tolak Brosur Kertas", category: "Refuse", description: "Tolak brosur fisik, selebaran, atau koran gratis jika Anda bisa membaca informasinya secara digital." },
    { day: 19, task: "Pelajari Simbol Plastik (1-7)", category: "Recycle", description: "Periksa wadah plastik di rumah Anda. Temukan nomor segitiga di bawahnya untuk tahu jenis plastik yang aman didaur ulang." },
    { day: 20, task: "Masak Sendiri di Rumah", category: "Reduce", description: "Memasak makanan segar sendiri secara dramatis meminimalkan sampah kemasan plastik pengantaran makanan." },
    { day: 21, task: "Hemat Energi Harian", category: "Reduce", description: "Matikan lampu kamar yang kosong dan cabut colokan pengisi daya yang tidak dipakai untuk menghemat emisi karbon." },
    { day: 22, task: "Beralih ke Pembalut Kain", category: "Reduce", description: "Untuk perempuan, pertimbangkan beralih ke menstrual cup atau pembalut kain reusable untuk menghemat ribuan pembalut sekali pakai." },
    { day: 23, task: "Gunakan Botol Kaca", category: "Reuse", description: "Gunakan kembali botol kaca bekas sirup atau selai untuk menyimpan bumbu dapur, sereal, atau tanaman hias air." },
    { day: 24, task: "Membuat Cairan Eco-Enzyme", category: "Rot", description: "Pelajari cara fermentasi limbah kulit buah segar dicampur gula merah dan air menjadi cairan pembersih serbaguna." },
    { day: 25, task: "Tolak Sampel Kosmetik Gratis", category: "Refuse", description: "Tolak sampel kosmetik saset kecil di toko yang sering kali berakhir langsung di tong sampah tanpa sempat dipakai." },
    { day: 26, task: "Hindari Kosmetik Mikroplastik", category: "Reduce", description: "Hindari sabun muka atau lulur yang menggunakan 'microbeads' karena butiran plastiknya mencemari biota laut." },
    { day: 27, task: "Bantu Bersihkan Lingkungan", category: "Reduce", description: "Sempatkan waktu 10 menit hari ini memungut sampah plastik di sekitar jalan rumah atau taman terdekat Anda." },
    { day: 28, task: "Buat Rencana Belanja Rinci", category: "Reduce", description: "Tulis daftar belanja spesifik sebelum ke toko demi mencegah pembelian impulsif bahan makanan yang berakhir kedaluwarsa." },
    { day: 29, task: "Bagikan Edukasi Minim Sampah", category: "Reduce", description: "Posting satu tips zero waste di media sosial Anda hari ini untuk mengajak teman Anda turut serta menjaga bumi." },
    { day: 30, task: "Refleksi & Komitmen Baru", category: "Reduce", description: "Selamat! Tulis refleksi perjalanan 30 hari Anda. Putuskan kebiasaan ramah lingkungan mana yang akan Anda pertahankan selamanya." },
  ];

  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [selectedDay, setSelectedDay] = useState<ChallengeDay | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>("All");

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem("zero_waste_challenge_completed");
    if (saved) {
      try {
        setCompletedDays(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const toggleDay = (dayNum: number, e: MouseEvent) => {
    e.stopPropagation(); // Prevent opening modal
    let updated: number[];
    if (completedDays.includes(dayNum)) {
      updated = completedDays.filter((d) => d !== dayNum);
    } else {
      updated = [...completedDays, dayNum];
    }
    setCompletedDays(updated);
    localStorage.setItem("zero_waste_challenge_completed", JSON.stringify(updated));
  };

  const handleResetChallenge = () => {
    if (window.confirm("Apakah Anda yakin ingin menyetel ulang semua kemajuan tantangan Anda?")) {
      setCompletedDays([]);
      localStorage.removeItem("zero_waste_challenge_completed");
    }
  };

  const categories = ["All", "Refuse", "Reduce", "Reuse", "Recycle", "Rot"];

  const filteredDays = filterCategory === "All"
    ? challengeDays
    : challengeDays.filter((d) => d.category === filterCategory);

  const completionRate = Math.round((completedDays.length / challengeDays.length) * 100);

  // Milestone check
  const getMilestone = () => {
    const count = completedDays.length;
    if (count === 30) return { title: "Eco-Warrior Sejati", desc: "Anda telah menyelesaikan seluruh tantangan hidup lestari!", icon: <Trophy className="w-8 h-8 text-amber-500" /> };
    if (count >= 20) return { title: "Sahabat Hijau Konsisten", desc: "Karakter peduli lingkungan Anda sudah sangat kuat!", icon: <Award className="w-8 h-8 text-teal-600" /> };
    if (count >= 10) return { title: "Pelopor Perubahan", desc: "Hebat! Anda menginspirasi lingkungan sekitar.", icon: <Star className="w-8 h-8 text-emerald-500" /> };
    if (count >= 1) return { title: "Pemula Peduli", desc: "Awal perjalanan yang baik menuju bebas sampah!", icon: <Leaf className="w-8 h-8 text-emerald-600" /> };
    return { title: "Calon Penyelamat Bumi", desc: "Centang tantangan pertama Anda hari ini untuk memulai langkah!", icon: <Circle className="w-8 h-8 text-slate-300" /> };
  };

  const milestone = getMilestone();

  return (
    <section id="challenge-board" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 mb-3">
            <Trophy className="w-3.5 h-3.5" />
            <span>Tantangan Aksi</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Tantangan 30 Hari Minim Sampah
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Membangun kebiasaan ramah lingkungan baru itu menyenangkan! Lakukan satu aksi kecil setiap harinya dan pantau progres transformasi gaya hidup Anda.
          </p>
        </div>

        {/* Milestone Badge & Progress Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 items-stretch">
          
          {/* Progress Overview Card */}
          <div className="lg:col-span-8 rounded-3xl border border-slate-100 bg-slate-50/50 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Kemajuan Anda</h3>
                  <p className="text-xs text-slate-500 mt-1">Selesaikan aksi demi aksi untuk menaikkan skor kelestarian</p>
                </div>
                <span className="text-3xl font-black text-emerald-600 tracking-tight">{completedDays.length} <span className="text-sm font-semibold text-slate-400">/ 30 Hari</span></span>
              </div>

              {/* Advanced Custom Progress Meter */}
              <div className="space-y-2">
                <div className="h-4 w-full bg-slate-200/60 rounded-full overflow-hidden p-0.5 shadow-inner">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${completionRate}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                  />
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-500">
                  <span>0%</span>
                  <span>{completionRate}% Selesai</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-slate-200/50 items-center justify-between">
              <p className="text-xs text-slate-500 text-center sm:text-left">
                *Klik pada kotak angka hari untuk melihat informasi dan detail tugas harian secara lengkap.
              </p>
              {completedDays.length > 0 && (
                <button
                  onClick={handleResetChallenge}
                  className="text-xs text-red-500 hover:text-red-700 font-bold tracking-tight bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  Setel Ulang Tantangan
                </button>
              )}
            </div>
          </div>

          {/* Active Milestone Card */}
          <div className="lg:col-span-4 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/40 via-emerald-50/10 to-transparent p-6 flex flex-col items-center justify-center text-center">
            <div className="p-4 bg-white rounded-2xl shadow-sm border border-emerald-100/50 mb-4">
              {milestone.icon}
            </div>
            <span className="text-xs font-bold tracking-wider text-emerald-700 uppercase mb-1">Status Lencana</span>
            <h4 className="text-lg font-extrabold text-slate-900 leading-snug">{milestone.title}</h4>
            <p className="text-xs text-slate-500 mt-1 max-w-xs leading-relaxed">{milestone.desc}</p>
          </div>
        </div>

        {/* 5R Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-8" id="challenge-filters">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                filterCategory === cat
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100"
              }`}
              id={`filter-btn-${cat}`}
            >
              {cat === "All" ? "Semua Aksi" : cat}
            </button>
          ))}
        </div>

        {/* 30 Days Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4" id="challenge-grid">
          {filteredDays.map((dayObj) => {
            const isCompleted = completedDays.includes(dayObj.day);
            return (
              <motion.div
                key={dayObj.day}
                whileHover={{ y: -2 }}
                onClick={() => setSelectedDay(dayObj)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between h-36 relative select-none group ${
                  isCompleted
                    ? "border-emerald-200 bg-emerald-50/20"
                    : "border-slate-100 bg-white hover:border-slate-300 hover:shadow-md"
                }`}
                id={`day-card-${dayObj.day}`}
              >
                <div className="flex justify-between items-start">
                  <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded-full ${
                    isCompleted ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-500"
                  }`}>
                    Hari {dayObj.day}
                  </span>

                  {/* Custom Styled Interactive Checkbox */}
                  <button
                    onClick={(e) => toggleDay(dayObj.day, e)}
                    className={`h-6 w-6 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                      isCompleted
                        ? "bg-emerald-500 border-emerald-500 text-white"
                        : "border-slate-200 group-hover:border-slate-400 bg-white"
                    }`}
                    id={`checkbox-day-${dayObj.day}`}
                    title={isCompleted ? "Tandai Belum Selesai" : "Tandai Selesai"}
                  >
                    {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : null}
                  </button>
                </div>

                <div className="mt-4">
                  <h4 className={`text-xs sm:text-sm font-bold leading-tight group-hover:text-emerald-600 transition-colors ${
                    isCompleted ? "text-slate-500 line-through" : "text-slate-800"
                  }`}>
                    {dayObj.task}
                  </h4>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block mt-1">
                    # {dayObj.category}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Task Details Modal (AnimatePresence) */}
        <AnimatePresence>
          {selectedDay && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="challenge-modal">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedDay(null)}
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-100 z-10"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs font-bold font-mono px-3 py-1 rounded-full">
                    <Star className="w-3 h-3 fill-emerald-800" />
                    Hari {selectedDay.day}
                  </span>
                  <button
                    onClick={() => setSelectedDay(null)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-wider block mb-1">
                      Kategori 5R: {selectedDay.category}
                    </span>
                    <h3 className="text-xl font-black text-slate-950 tracking-tight leading-snug">
                      {selectedDay.task}
                    </h3>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {selectedDay.description}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={(e) => {
                        toggleDay(selectedDay.day, e as any);
                        setSelectedDay(null);
                      }}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-all cursor-pointer ${
                        completedDays.includes(selectedDay.day)
                          ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                          : "bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-600/10"
                      }`}
                    >
                      {completedDays.includes(selectedDay.day) ? (
                        <>Tandai Belum Selesai</>
                      ) : (
                        <>
                          <Check className="w-4 h-4" />
                          Selesaikan Aksi Ini
                        </>
                      )}
                    </button>
                    
                    <ShareButton
                      variant="icon"
                      shareText={`Saya sedang mengikuti tantangan hari ke-${selectedDay.day}: "${selectedDay.task}" dalam kampanye hidup minim sampah! Bergabunglah denganku menjaga bumi!`}
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
