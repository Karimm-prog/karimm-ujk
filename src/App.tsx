import { useState, useEffect, MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Leaf, Menu, X, ArrowUp, Sparkles, Heart } from "lucide-react";
import Hero from "./components/Hero";
import WasteCalculator from "./components/WasteCalculator";
import ChallengeBoard from "./components/ChallengeBoard";
import EducationHub from "./components/EducationHub";
import EcoQuiz from "./components/EcoQuiz";
import PledgeWall from "./components/PledgeWall";
import Footer from "./components/Footer";

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor window scroll to show "back to top" button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleSmoothScroll = (id: string, e?: MouseEvent) => {
    if (e) e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  const menuItems = [
    { label: "Kalkulator", id: "waste-calculator" },
    { label: "Tantangan 30-Hari", id: "challenge-board" },
    { label: "Edu-Hub 5R", id: "education-hub" },
    { label: "Kuis Trivia", id: "eco-quiz" },
    { label: "Dinding Janji", id: "pledge-wall" }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased scroll-smooth selection:bg-emerald-100 selection:text-emerald-900">
      
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-100 transition-all duration-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div
              onClick={() => handleSmoothScroll("root")}
              className="flex items-center gap-2 cursor-pointer"
            >
              <div className="p-1.5 rounded-lg bg-emerald-600 shadow-sm shadow-emerald-600/10">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold tracking-tight text-lg text-slate-900">
                EcoHidup
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleSmoothScroll(item.id, e)}
                  className="text-xs sm:text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <button
                onClick={(e) => handleSmoothScroll("challenge-board", e)}
                className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-md shadow-emerald-600/5 cursor-pointer"
              >
                Ikut Aksi
              </button>
            </nav>

            {/* Mobile Menu Icon */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-1.5 rounded-lg text-slate-600 hover:text-emerald-600 hover:bg-slate-50 transition-colors cursor-pointer"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-slate-100 bg-white"
            >
              <div className="px-4 py-4 space-y-3">
                {menuItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleSmoothScroll(item.id, e)}
                    className="block text-sm font-bold text-slate-600 hover:text-emerald-600 hover:bg-slate-50/50 px-3 py-2 rounded-xl transition-all"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="pt-2">
                  <button
                    onClick={() => handleSmoothScroll("challenge-board")}
                    className="w-full text-center bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
                  >
                    Ikut Aksi 30-Hari
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Campaign Sections */}
      <main>
        {/* Hero Banner with Stats */}
        <Hero
          onStartChallenge={() => handleSmoothScroll("challenge-board")}
          onStartCalculator={() => handleSmoothScroll("waste-calculator")}
        />

        {/* Interactive Waste Calculator */}
        <WasteCalculator />

        {/* 30-Day Zero-Waste Habits Challenge */}
        <ChallengeBoard />

        {/* Deep Sustainability & 5R Education Hub */}
        <EducationHub />

        {/* Eco trivia Quiz */}
        <EcoQuiz />

        {/* Live Pledge Wall Guestbook */}
        <PledgeWall />
      </main>

      {/* Campaign Footer */}
      <Footer />

      {/* Back to Top Float Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => handleSmoothScroll("root")}
            className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 hover:shadow-xl transition-all hover:-translate-y-0.5 active:scale-95 cursor-pointer"
            title="Kembali ke atas"
            id="btn-back-to-top"
          >
            <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
