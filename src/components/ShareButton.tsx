import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Share2, Copy, Check, Send, MessageSquare, Twitter, Facebook } from "lucide-react";

interface ShareButtonProps {
  title?: string;
  shareText: string;
  shareUrl?: string;
  className?: string;
  variant?: "primary" | "outline" | "ghost" | "icon" | "accent";
}

export default function ShareButton({
  title = "Bagikan",
  shareText,
  shareUrl = typeof window !== "undefined" ? window.location.origin : "",
  className = "",
  variant = "outline",
}: ShareButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullShareText = `${shareText}\n\nPelajari kampanye ini di: ${shareUrl || "Kampanye Hidup Minim Sampah"}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullShareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Gagal menyalin teks: ", err);
    }
  };

  const shareLinks = {
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(fullShareText)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(fullShareText)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
  };

  const getButtonStyles = () => {
    switch (variant) {
      case "primary":
        return "bg-emerald-600 text-white hover:bg-emerald-500 shadow-md shadow-emerald-600/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2 cursor-pointer";
      case "accent":
        return "bg-amber-600 text-white hover:bg-amber-500 shadow-md shadow-amber-600/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2 cursor-pointer";
      case "ghost":
        return "text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-1.5 cursor-pointer";
      case "icon":
        return "p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-all cursor-pointer flex items-center justify-center";
      case "outline":
      default:
        return "border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-800 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-all inline-flex items-center gap-2 cursor-pointer";
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`${getButtonStyles()} ${className}`}
        id={`btn-share-trigger-${title.toLowerCase().replace(/\s+/g, "-") || "share"}`}
        title="Bagikan ke Media Sosial"
      >
        <Share2 className="w-4 h-4" />
        {variant !== "icon" && <span>{title}</span>}
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            {/* Background Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl border border-slate-100 z-10 text-left"
              id="share-modal-container"
            >
              <div className="flex justify-between items-center mb-5">
                <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-emerald-600" />
                  Bagikan Aksi Hijau Anda
                </h4>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer text-xs font-bold"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                {/* Text preview */}
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-600 italic leading-relaxed max-h-24 overflow-y-auto">
                  "{shareText}"
                </div>

                {/* Social Share Grid */}
                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href={shareLinks.whatsapp}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 bg-white hover:bg-emerald-50/50 hover:border-emerald-200 transition-all text-slate-700 hover:text-emerald-700 cursor-pointer text-center group"
                    id="share-link-whatsapp"
                  >
                    <MessageSquare className="w-6 h-6 text-emerald-500 group-hover:scale-110 transition-transform mb-1.5" />
                    <span className="text-[10px] font-bold">WhatsApp</span>
                  </a>

                  <a
                    href={shareLinks.twitter}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 bg-white hover:bg-sky-50/50 hover:border-sky-200 transition-all text-slate-700 hover:text-sky-700 cursor-pointer text-center group"
                    id="share-link-twitter"
                  >
                    <Twitter className="w-6 h-6 text-sky-400 group-hover:scale-110 transition-transform mb-1.5" />
                    <span className="text-[10px] font-bold">Twitter / X</span>
                  </a>

                  <a
                    href={shareLinks.facebook}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="flex flex-col items-center justify-center p-3 rounded-2xl border border-slate-100 bg-white hover:bg-blue-50/50 hover:border-blue-200 transition-all text-slate-700 hover:text-blue-700 cursor-pointer text-center group"
                    id="share-link-facebook"
                  >
                    <Facebook className="w-6 h-6 text-blue-600 group-hover:scale-110 transition-transform mb-1.5" />
                    <span className="text-[10px] font-bold">Facebook</span>
                  </a>
                </div>

                {/* Copy Text Button */}
                <button
                  onClick={handleCopy}
                  className={`w-full py-3 px-4 rounded-2xl border transition-all flex items-center justify-center gap-2 text-xs font-semibold cursor-pointer ${
                    copied
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                  id="btn-share-copy-text"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600 animate-bounce" />
                      <span>Teks Berhasil Disalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-500" />
                      <span>Salin Laporan & Link Kampanye</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
