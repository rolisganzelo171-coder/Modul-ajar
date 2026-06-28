/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { ModulAjar, FaseKey, MapelKey } from "./types";
import { generateSingleModul, generateAllCombinations, SUGGESTED_THEMES } from "./data";
import BrandingHeader from "./components/BrandingHeader";
import ModulForm from "./components/ModulForm";
import ModulPresenter from "./components/ModulPresenter";
import SlideModal from "./components/SlideModal";
import { Info, Sparkles, Heart, School, HelpCircle } from "lucide-react";

export default function App() {
  const [modulList, setModulList] = useState<ModulAjar[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeSlideModul, setActiveSlideModul] = useState<ModulAjar | null>(null);
  const [isSlideOpen, setIsSlideOpen] = useState(false);

  // Initialize with default rich preloaded set of modules on first load
  useEffect(() => {
    // Generate 24 standard local modules instantly
    const initialList = generateAllCombinations("Eksplorasi Sawah Tebu Sumberduren", 105);
    setModulList(initialList);
  }, []);

  const handleGenerate = (params: {
    tema: string;
    selectedFases: FaseKey[];
    selectedMapels: MapelKey[];
    alokasiWaktu: number;
    generateAll48: boolean;
  }) => {
    setIsGenerating(true);

    // Simulate short, reassuring loader so that teachers get a premium generating experience
    setTimeout(() => {
      const newList: ModulAjar[] = [];

      if (params.generateAll48) {
        // Generate the FULL set of 48:
        // We have 24 combinations (3 Fases x 8 Mapels). We generate 2 modules for each combination.
        // Module A uses the teacher's custom theme/title.
        // Module B uses an automatic alternative local theme from SUGGESTED_THEMES.
        const phases: FaseKey[] = ["A", "B", "C"];
        const mapels: MapelKey[] = ["PAI", "PPKN", "IND", "MAT", "IPAS", "PJOK", "SENI", "ENG"];

        phases.forEach((fase) => {
          mapels.forEach((mapel, index) => {
            // Module 1: Custom theme
            newList.push(generateSingleModul(fase, mapel, params.tema, params.alokasiWaktu));

            // Module 2: Alternative local theme (cycled from suggestions)
            const suggestion = SUGGESTED_THEMES[index % SUGGESTED_THEMES.length];
            newList.push(
              generateSingleModul(fase, mapel, suggestion.title, params.alokasiWaktu)
            );
          });
        });
      } else {
        // Generate only the specific selected combinations
        params.selectedFases.forEach((fase) => {
          params.selectedMapels.forEach((mapel) => {
            newList.push(
              generateSingleModul(fase, mapel, params.tema, params.alokasiWaktu)
            );
          });
        });
      }

      setModulList(newList);
      setIsGenerating(false);

      // Smooth scroll to results tab
      const resultsSection = document.getElementById("results-section");
      if (resultsSection) {
        resultsSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 1200);
  };

  const handleOpenSlide = (modul: ModulAjar) => {
    setActiveSlideModul(modul);
    setIsSlideOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col justify-between font-sans selection:bg-emerald-200">
      <div className="w-full pb-8">
        {/* 1. BRANDING BANNER HEADER */}
        <BrandingHeader />
 
        {/* 2. MAIN DASHBOARD CONTENT */}
        <main className="max-w-4xl mx-auto px-4 mt-4 sm:mt-5 space-y-5">
          
          {/* Welcome Intro Section */}
          <section className="glass-card rounded-xl p-4 border border-emerald-100 shadow-sm space-y-2.5">
            <h3 className="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wide">
              <School className="w-4 h-4 text-emerald-700 shrink-0" />
              Selamat Datang Ustadz & Ustadzah MI Mambaul Ulum
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              Aplikasi ini membantu ustadz/ustadzah menyusun **Modul Ajar Deep Learning (3M)** berbasis kearifan lokal pedesaan secara praktis dan otomatis. Semua rancangan aktivitas, LKPD, dan bahan bacaan diformulasikan secara khusus menyebutkan lokasi asri **Sumberduren, Krucil, Probolinggo**, memperkuat kecintaan siswa terhadap potensi agraris dan harmoni budaya Madura-Jawa di lereng Argopuro.
            </p>
          </section>
 
          {/* 3. INPUT CONFIGURATION FORM */}
          <section id="form-section">
            <ModulForm onGenerate={handleGenerate} isGenerating={isGenerating} />
          </section>
 
          {/* 4. MODUL AJAR RESULTS VIEWER CONTAINER */}
          <section id="results-section" className="space-y-3 scroll-mt-4">
            <div className="flex items-center gap-2 px-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest">
                Hasil Modul Ajar Deep Learning
              </h3>
            </div>
            
            <ModulPresenter modulList={modulList} onOpenSlide={handleOpenSlide} />
          </section>
 
        </main>
      </div>
 
      {/* 5. BRANDING FOOTER */}
      <footer className="mi-header border-t border-zinc-200/20 text-white py-5 px-4 mt-8">
        <div className="max-w-4xl mx-auto text-center space-y-2.5">
          <div className="flex justify-center items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center border border-emerald-300 shadow-sm">
              <School className="w-3.5 h-3.5 text-emerald-800" />
            </div>
            <span className="font-extrabold text-[10px] tracking-wider uppercase text-emerald-100">
              MI Mambaul Ulum Sumberduren
            </span>
          </div>
          
          <p className="text-xs text-emerald-100/90 leading-relaxed font-semibold max-w-xl mx-auto">
            "Dibuat untuk mendukung pembelajaran kontekstual lingkungan pedesaan, agraris, dan budaya Madura-Jawa."
          </p>
 
          <div className="pt-2.5 border-t border-white/10 text-[9px] text-emerald-200/60 font-mono">
            &copy; 2026 MI Mambaul Ulum Sumberduren • Krucil, Probolinggo, Jawa Timur • Terbuka & Inklusif
          </div>
        </div>
      </footer>

      {/* 6. INTERACTIVE SLIDES MODAL */}
      <SlideModal
        modul={activeSlideModul}
        isOpen={isSlideOpen}
        onClose={() => setIsSlideOpen(false)}
      />
    </div>
  );
}
