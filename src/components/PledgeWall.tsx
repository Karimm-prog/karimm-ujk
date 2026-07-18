import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, User, Check, Send, Globe, Sparkles } from "lucide-react";
import { Pledge } from "../types";
import ShareButton from "./ShareButton";

export default function PledgeWall() {
  const initialPledges: Pledge[] = [
    {
      id: "1",
      name: "Annisa Rahmawati",
      action: "Mulai hari ini saya berkomitmen penuh membawa botol minum (tumblr) lipat kemanapun pergi untuk meniadakan botol PET sekali pakai.",
      date: "17 Juli 2026",
      likes: 24
    },
    {
      id: "2",
      name: "Budi Santoso",
      action: "Bertekad mengompos sisa sayuran mentah dapur menggunakan metode ember tumpuk demi menahan laju gas metana ke atmosfir.",
      date: "16 Juli 2026",
      likes: 18
    },
    {
      id: "3",
      name: "Dewi Lestari",
      action: "Menolak tegas segala kantong kresek di pasar dan supermarket dengan membiasakan membawa 3 tas kanvas lipat di jok motor.",
      date: "15 Juli 2026",
      likes: 31
    },
    {
      id: "4",
      name: "Fajar Pratama",
      action: "Selalu mencentang tombol 'Tanpa Alat Makan Plastik' saat memesan pengiriman kuliner online guna mengurangi sampah hulu.",
      date: "14 Juli 2026",
      likes: 15
    }
  ];

  const presetActions = [
    "Membawa botol minum (tumblr) sendiri setiap hari.",
    "Menolak kantong plastik belanja & memakai reusable bag.",
    "Memilah sampah organik & anorganik kering di rumah.",
    "Mengurangi pemakaian tisu & beralih ke lap kain.",
    "Mengompos sisa makanan / sampah organik dapur.",
    "Menolak sedotan & alat makan plastik sekali pakai."
  ];

  const [pledges, setPledges] = useState<Pledge[]>([]);
  const [userName, setUserName] = useState("");
  const [selectedPreset, setSelectedPreset] = useState("");
  const [customAction, setCustomAction] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [lastPledgeName, setLastPledgeName] = useState("");
  const [lastPledgeAction, setLastPledgeAction] = useState("");

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem("eco_pledges");
    if (saved) {
      try {
        setPledges(JSON.parse(saved));
      } catch (e) {
        console.error(e);
        setPledges(initialPledges);
      }
    } else {
      setPledges(initialPledges);
    }
  }, []);

  const savePledges = (list: Pledge[]) => {
    setPledges(list);
    localStorage.setItem("eco_pledges", JSON.stringify(list));
  };

  const handleLike = (id: string) => {
    const updated = pledges.map((p) => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    savePledges(updated);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;

    const finalAction = customAction.trim() || selectedPreset || presetActions[0];

    const today = new Date();
    const formattedDate = today.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const newPledge: Pledge = {
      id: Date.now().toString(),
      name: userName.trim(),
      action: finalAction,
      date: formattedDate,
      likes: 1
    };

    const updated = [newPledge, ...pledges];
    savePledges(updated);

    // Save for share dialog
    setLastPledgeName(userName.trim());
    setLastPledgeAction(finalAction);

    // Reset Form
    setUserName("");
    setSelectedPreset("");
    setCustomAction("");
    setSubmitSuccess(true);

    setTimeout(() => {
      setSubmitSuccess(false);
    }, 4000);
  };

  return (
    <section id="pledge-wall" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 mb-3">
            <Globe className="w-3.5 h-3.5" />
            <span>Dinding Komitmen Bersama</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Suarakan Janji Hijau Anda!
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Komitmen tertulis memperkuat tekad psikologis kita. Pilih satu resolusi ramah lingkungan, tulis nama Anda, dan mari tunjukkan solidaritas peduli bumi!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Side: Submit Pledge Form */}
          <div className="lg:col-span-5 rounded-3xl border border-slate-100 bg-slate-50/50 p-6 sm:p-8 shadow-xl shadow-slate-100/50">
            <h3 className="text-lg font-extrabold text-slate-900 mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              Tulis Komitmen Baru Anda
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Nama Lengkap / Panggilan</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <User className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Contoh: Dian Wijaya"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-slate-800 font-medium"
                    id="input-pledge-name"
                  />
                </div>
              </div>

              {/* Preset Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Pilih Janji Aksi Ramah Lingkungan</label>
                <select
                  value={selectedPreset}
                  onChange={(e) => {
                    setSelectedPreset(e.target.value);
                    setCustomAction("");
                  }}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-slate-700 font-medium"
                  id="select-pledge-preset"
                >
                  <option value="">-- Pilih janji atau tulis sendiri di bawah --</option>
                  {presetActions.map((action, idx) => (
                    <option key={idx} value={action}>{action}</option>
                  ))}
                </select>
              </div>

              {/* Custom Input */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Atau Tulis Sendiri (Opsional)</label>
                  {selectedPreset && <span className="text-[10px] font-bold text-amber-600 uppercase">Menimpa Pilihan Di Atas</span>}
                </div>
                <textarea
                  value={customAction}
                  onChange={(e) => {
                    setCustomAction(e.target.value);
                    if (e.target.value) setSelectedPreset("");
                  }}
                  rows={3}
                  placeholder="Tulis janji personal Anda untuk mengurangi sampah..."
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-slate-800 placeholder-slate-400 font-medium"
                  id="textarea-pledge-custom"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-600/10 transition-all hover:bg-emerald-500 cursor-pointer"
                id="btn-submit-pledge"
              >
                <Send className="w-4 h-4" />
                Kirim Komitmen Saya
              </button>
            </form>

            {/* Success Micro Alert */}
            <AnimatePresence>
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-bold flex flex-col gap-3"
                  id="pledge-success-alert"
                >
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0 text-emerald-600 font-bold" />
                    <span>Terima kasih! Janji hijau Anda berhasil ditempel di dinding komitmen.</span>
                  </div>
                  {lastPledgeAction && (
                    <div className="pt-2 border-t border-emerald-100/70 flex items-center justify-between gap-2">
                      <span className="text-[10px] text-emerald-700/80 italic font-normal line-clamp-1">"{lastPledgeAction}"</span>
                      <ShareButton
                        variant="primary"
                        title="Bagikan Janji"
                        shareText={`Saya, ${lastPledgeName}, baru saja berkomitmen: "${lastPledgeAction}" di Kampanye Hidup Minim Sampah. Mari ikut suarakan komitmen hijaumu!`}
                        className="py-1 px-3.5 rounded-lg shrink-0 text-[10px]"
                      />
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Side: Pledges Wall Grid */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <span className="text-sm font-bold text-slate-800">Komitmen Terbaru</span>
              <span className="text-xs text-slate-400 font-mono font-medium">{pledges.length} Komitmen Terdaftar</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2" id="pledges-scroller">
              <AnimatePresence initial={false}>
                {pledges.map((p) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="p-5 rounded-2xl border border-slate-100 bg-white shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group relative"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-3">
                        <div>
                          <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-emerald-600 transition-colors">{p.name}</h4>
                          <span className="text-[10px] text-slate-400 font-medium block">{p.date}</span>
                        </div>
                        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      
                      <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                        "{p.action}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">#EcoPledge</span>
                      
                      <div className="flex items-center gap-2.5">
                        <ShareButton
                          variant="ghost"
                          title=""
                          shareText={`Inspirasi janji ramah lingkungan dari ${p.name}: "${p.action}". Mari bergabung suarakan janji hijaumu untuk bumi!`}
                          className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-emerald-600"
                        />
                        <button
                          onClick={() => handleLike(p.id)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-red-500 transition-colors cursor-pointer"
                          id={`btn-like-${p.id}`}
                        >
                          <Heart className="w-3.5 h-3.5 fill-current" />
                          <span>{p.likes}</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
