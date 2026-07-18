import { MouseEvent } from "react";
import { Leaf, Heart, Globe2 } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSmoothScroll = (id: string, e: MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 md:py-16 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Core footer elements */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start pb-10 border-b border-slate-800">
          
          {/* Logo & Slogan Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="p-1.5 rounded-lg bg-emerald-600">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold tracking-tight text-lg">Kampanye Hidup Minim Sampah</span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Sebuah inisiatif kampanye digital edukasi gaya hidup minim sampah (zero waste lifestyle) dan advokasi sains sustainability untuk mendorong perubahan kebiasaan harian masyarakat Indonesia.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold font-mono uppercase tracking-wider">
              <Globe2 className="w-4 h-4 animate-spin-slow" />
              <span>Satu Bumi, Masa Depan Lestari</span>
            </div>
          </div>

          {/* Quick Navigation Links Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest">Navigasi Fitur</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#waste-calculator"
                  onClick={(e) => handleSmoothScroll("waste-calculator", e)}
                  className="hover:text-emerald-400 transition-colors"
                >
                  Kalkulator Sampah
                </a>
              </li>
              <li>
                <a
                  href="#challenge-board"
                  onClick={(e) => handleSmoothScroll("challenge-board", e)}
                  className="hover:text-emerald-400 transition-colors"
                >
                  Tantangan 30-Hari
                </a>
              </li>
              <li>
                <a
                  href="#education-hub"
                  onClick={(e) => handleSmoothScroll("education-hub", e)}
                  className="hover:text-emerald-400 transition-colors"
                >
                  Materi Edu-Hub
                </a>
              </li>
              <li>
                <a
                  href="#eco-quiz"
                  onClick={(e) => handleSmoothScroll("eco-quiz", e)}
                  className="hover:text-emerald-400 transition-colors"
                >
                  Kuis Trivia Ekologi
                </a>
              </li>
              <li>
                <a
                  href="#pledge-wall"
                  onClick={(e) => handleSmoothScroll("pledge-wall", e)}
                  className="hover:text-emerald-400 transition-colors"
                >
                  Dinding Komitmen
                </a>
              </li>
            </ul>
          </div>

          {/* Educational Disclaimer Column */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase tracking-widest font-sans">Aksi Sederhana Anda</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              "Kita tidak membutuhkan segelintir orang melakukan zero-waste dengan sempurna. Kita membutuhkan miliaran orang melakukannya dengan tidak sempurna namun konsisten."
            </p>
            <p className="text-xs text-slate-500 font-semibold">
              — Anne-Marie Bonneau (Zero Waste Chef)
            </p>
          </div>

        </div>

        {/* Copyright disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} Kampanye Hidup Minim Sampah. Seluruh Kode Terbuka & Bebas Digunakan.</p>
          <div className="flex items-center gap-1.5">
            <span>Dibuat dengan rasa cinta untuk Bumi</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" />
          </div>
        </div>

      </div>
    </footer>
  );
}
