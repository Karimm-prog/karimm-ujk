import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, RefreshCw, XSquare, Recycle, Trash2, ArrowRight, BookOpen, Clock, Heart } from "lucide-react";
import { EducationalArticle } from "../types";
import ShareButton from "./ShareButton";

export default function EducationHub() {
  const [activeTab, setActiveTab] = useState<string>("Refuse");

  const rPrinciples = [
    {
      id: "Refuse",
      title: "1. Refuse (Menolak)",
      tagline: "Kunci utama mencegah sampah masuk ke hidup Anda",
      icon: <XSquare className="w-6 h-6 text-red-500" />,
      explanation: "Langkah pertama dan paling penting dalam zero waste. Refuse berarti berani menolak segala sesuatu yang ditawarkan kepada kita yang berpotensi menjadi sampah cepat saji atau sekali pakai.",
      examples: [
        "Menolak sedotan plastik saat membeli jus atau teh.",
        "Menolak brosur atau pamflet promosi kertas fisik di tempat umum.",
        "Menolak alat makan plastik gratis saat membeli makanan online."
      ],
      impact: "Mencegah pembuatan sampah langsung dari hulu, menghemat energi produksi manufaktur hingga 100% dari item tersebut.",
      color: "border-red-100 bg-red-50/20 text-red-900"
    },
    {
      id: "Reduce",
      title: "2. Reduce (Mengurangi)",
      tagline: "Membatasi apa yang benar-benar kita konsumsi",
      icon: <Clock className="w-6 h-6 text-amber-500" />,
      explanation: "Reduce fokus pada pemangkasan jumlah pembelian barang dan konsumsi kita secara sadar. Memilih kepraktisan minimalis demi menghindari barang berlebih yang tak terpakai.",
      examples: [
        "Membeli bahan pangan dalam jumlah grosir/curah besar untuk mengurangi saset plastik.",
        "Membatasi membeli pakaian mode cepat (fast fashion) yang cepat rusak.",
        "Merencanakan menu makan mingguan secara presisi agar tidak ada sisa bahan busuk."
      ],
      impact: "Menurunkan eksploitasi ekstraksi bahan mentah bumi dan memangkas jejak karbon pribadi secara masif.",
      color: "border-amber-100 bg-amber-50/20 text-amber-900"
    },
    {
      id: "Reuse",
      title: "3. Reuse (Gunakan Kembali)",
      tagline: "Memperpanjang siklus hidup setiap barang",
      icon: <RefreshCw className="w-6 h-6 text-blue-500" />,
      explanation: "Menggunakan kembali apa yang sudah kita miliki daripada langsung membuangnya dan membeli barang baru. Berpikir kreatif memanfaatkan material tua.",
      examples: [
        "Selalu membawa tumblr minum dan kotak bekal pribadi.",
        "Memanfaatkan toples kaca bekas selai untuk wadah bumbu dapur.",
        "Memperbaiki sepatu yang jebol atau pakaian robek alih-alih langsung membuang."
      ],
      impact: "Mengurangi tumpukan sampah instan dan menunda kebutuhan energi peleburan ulang pabrik manufaktur.",
      color: "border-blue-100 bg-blue-50/20 text-blue-900"
    },
    {
      id: "Recycle",
      title: "4. Recycle (Daur Ulang)",
      tagline: "Langkah pertahanan terakhir untuk material mati",
      icon: <Recycle className="w-6 h-6 text-emerald-500" />,
      explanation: "Daur ulang bukanlah solusi pertama, melainkan benteng pertahanan terakhir. Daur ulang adalah proses mengubah sampah terpilah kering menjadi bahan baku sekunder berharga baru.",
      examples: [
        "Memilah botol plastik PET dan menyalurkannya ke bank sampah lokal.",
        "Mengumpulkan kertas dan kardus bekas untuk dicacah ulang.",
        "Mengirim botol kaca dan kaleng logam ke pabrik peleburan daur ulang."
      ],
      impact: "Menyelamatkan material berharga dari kepunahan di TPA dan menghemat bahan dasar minyak bumi pembuat plastik baru.",
      color: "border-emerald-100 bg-emerald-50/20 text-emerald-900"
    },
    {
      id: "Rot",
      title: "5. Rot (Membusukkan/Kompos)",
      tagline: "Mengembalikan sisa nutrisi kembali ke bumi",
      icon: <Trash2 className="w-6 h-6 text-yellow-600" />,
      explanation: "Rot adalah mengolah semua sampah organik basah (sisa makanan, sayur, dedaunan) agar membusuk secara alami melalui komposting menjadi pupuk tanah kaya nutrisi.",
      examples: [
        "Menggunakan metode komposter Takakura di dalam rumah.",
        "Mengubur sisa sisa sayuran di lubang biopori pekarangan rumah.",
        "Mengolah sampah buah menjadi cairan multiguna berharga (Eco-Enzyme)."
      ],
      impact: "Mencegah sampah organik membusuk anaerob di TPA yang melepaskan gas metana (gas rumah kaca 25x lebih berbahaya dari CO2).",
      color: "border-yellow-100 bg-yellow-50/20 text-yellow-900"
    }
  ];

  const articles: EducationalArticle[] = [
    {
      title: "Anatomi Plastik: Mengapa Butuh 500 Tahun untuk Terurai?",
      category: "Sains Plastik",
      readTime: "4 mnt baca",
      summary: "Menguak alasan molekular mengapa rantai polimer sintetis buatan manusia sangat ditolak oleh alam, serta bahaya mikroplastik di piring makan kita.",
      content: "Plastik dibuat dari minyak bumi yang dipanaskan dan digabungkan menjadi rantai polimer yang sangat kuat. Mikroorganisme di tanah tidak mengenali ikatan kimia karbon sintetis ini sehingga tidak bisa mencernanya. Akibatnya, plastik tidak pernah benar-benar hilang; mereka hanya pecah menjadi butiran kecil berbahaya yang disebut mikroplastik, yang kini terdeteksi masuk ke jaringan tubuh ikan hingga sirkulasi darah manusia.",
      impact: "Membatasi plastik sekali pakai melindungi rantai makanan biologis kita secara langsung."
    },
    {
      title: "Ironi Food Waste: Kelaparan Global vs Tumpukan Sampah Organik",
      category: "Ketahanan Pangan",
      readTime: "5 mnt baca",
      summary: "Indonesia adalah pembuang sisa makanan terbesar kedua di dunia. Mari bedah dampaknya bagi ekonomi, lingkungan, dan kemanusiaan.",
      content: "Saat kita membuang sisa nasi atau sayuran layu, kita tidak hanya membuang makanan tersebut. Kita membuang seluruh air yang dipakai menyiramnya, bensin yang dipakai truk pengirimnya, dan keringat petani yang menanamnya. Di TPA, timbunan sisa makanan yang terhimpit tanpa oksigen menghasilkan gas metana pembakar atmosfer bumi.",
      impact: "Menghabiskan makanan di piring adalah bentuk kepedulian kemanusiaan paling praktis."
    },
    {
      title: "Menuju Ekonomi Sirkular: Selamat Tinggal Budaya Sekali Pakai",
      category: "Sustainability",
      readTime: "4 mnt baca",
      summary: "Mengenal konsep ekonomi sirkular yang meniru alam: di mana limbah dari satu proses menjadi makanan berharga untuk proses lainnya.",
      content: "Sistem ekonomi linier saat ini adalah: Ambil dari alam, Buat barang, Buang ke TPA (Take-Make-Waste). Ini tidak berkelanjutan. Ekonomi sirkular merancang produk sejak awal agar bisa dibongkar pasang, diperbaiki, dan dijadikan bahan mentah baru berulang-ulang tanpa menghasilkan limbah akhir sama sekali.",
      impact: "Mendukung bisnis ramah lingkungan mempercepat pergeseran ke ekonomi sirkular modern."
    }
  ];

  const [selectedArticle, setSelectedArticle] = useState<EducationalArticle | null>(null);

  const activeR = rPrinciples.find((r) => r.id === activeTab) || rPrinciples[0];

  return (
    <section id="education-hub" className="py-16 md:py-24 bg-emerald-950/5 border-y border-emerald-950/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Title Hub */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Edu-Hub Keberlanjutan</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Sains & Metode Gaya Hidup Lestari
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Pelajari landasan ilmiah, kerangka kerja taktis, serta artikel edukatif mendalam tentang cara melestarikan habitat kita.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Interactive 5R Framework */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">Kerangka Kerja 5R Zero Waste</h3>
              <p className="text-slate-500 text-sm">Gunakan struktur lima tingkatan ini sebagai peta jalan harian Anda untuk melumpuhkan timbunan sampah.</p>
            </div>

            {/* Vertical Tabs for Mobile/Desktop */}
            <div className="flex flex-wrap lg:flex-nowrap gap-2 bg-slate-100 p-1.5 rounded-2xl">
              {rPrinciples.map((r) => {
                const isSelected = activeTab === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => setActiveTab(r.id)}
                    className={`w-full text-center py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-white text-emerald-800 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {r.id}
                  </button>
                );
              })}
            </div>

            {/* Active R Detail Box */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className={`p-6 sm:p-8 rounded-3xl border ${activeR.color} space-y-5`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100">
                      {activeR.icon}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">{activeR.tagline}</span>
                      <h4 className="text-xl font-black text-slate-900 tracking-tight">{activeR.title}</h4>
                    </div>
                  </div>
                  <ShareButton
                    variant="outline"
                    title="Bagikan Prinsip"
                    shareText={`Mari pelajari prinsip zero waste: "${activeR.title}" - ${activeR.tagline}. ${activeR.explanation}`}
                    className="self-start sm:self-center"
                  />
                </div>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                  {activeR.explanation}
                </p>

                <div className="space-y-3 pt-2">
                  <h5 className="text-xs font-extrabold uppercase tracking-widest text-slate-500">Contoh Tindakan Nyata:</h5>
                  <ul className="space-y-2">
                    {activeR.examples.map((ex, idx) => (
                      <li key={idx} className="text-slate-700 text-sm flex items-start gap-2.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 mt-2 shrink-0 animate-pulse" />
                        <span className="leading-tight font-medium">{ex}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200/50">
                  <span className="text-xs font-bold text-emerald-800 block">Dampak Ekologis Langsung:</span>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">{activeR.impact}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Side: Educational Articles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-slate-900">Artikel & Esai Edukatif</h3>
              <span className="text-xs font-bold text-emerald-700">Terbaru</span>
            </div>

            <div className="space-y-4">
              {articles.map((art, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedArticle(art)}
                  className="p-5 rounded-2xl border border-slate-100 bg-white hover:border-emerald-200 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                  id={`article-card-${idx}`}
                >
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      <span className="bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">{art.category}</span>
                      <span>{art.readTime}</span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-emerald-600 transition-colors leading-snug">
                      {art.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                      {art.summary}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-bold text-emerald-600 group-hover:text-emerald-500 transition-colors mt-4">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Article Reader Modal */}
        <AnimatePresence>
          {selectedArticle && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4" id="article-reader-modal">
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedArticle(null)}
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="relative w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-100 z-10 max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-bold tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full uppercase">
                    {selectedArticle.category}
                  </span>
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer text-sm font-bold"
                  >
                    ✕ Tutup
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-snug">
                      {selectedArticle.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-2 text-xs text-slate-400 font-medium">
                      <span>Ditulis oleh Tim Kampanye</span>
                      <span>•</span>
                      <span>{selectedArticle.readTime}</span>
                    </div>
                  </div>

                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                    {selectedArticle.content}
                  </p>

                  <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-100/60 flex gap-3.5 items-start">
                    <Heart className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-pulse" />
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">Mengapa Ini Penting?</span>
                      <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed font-medium">
                        {selectedArticle.impact}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3">
                    <ShareButton
                      variant="primary"
                      title="Bagikan Artikel"
                      shareText={`Saya merekomendasikan artikel edukasi lingkungan yang bagus: "${selectedArticle.title}". Ringkasan: ${selectedArticle.summary}`}
                      className="w-full sm:w-auto"
                    />
                    <button
                      onClick={() => setSelectedArticle(null)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                    >
                      Tutup
                    </button>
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
