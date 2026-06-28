/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ModulAjar } from "../types";
import { X, ChevronLeft, ChevronRight, Play, Presentation, Sparkles, Smile, HelpCircle, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SlideModalProps {
  modul: ModulAjar | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function SlideModal({ modul, isOpen, onClose }: SlideModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!modul || !isOpen) return null;

  const totalSlides = 12;

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  // Pre-configured structured slide lists based on modul content
  const renderSlideContent = () => {
    switch (currentSlide) {
      case 0:
        return (
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
              <Presentation className="w-4 h-4 text-emerald-400" />
              SLIDE AJAR DIGITAL
            </div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tight text-white uppercase leading-tight">
              {modul.tema}
            </h1>
            <p className="text-sm md:text-base text-emerald-200 font-medium max-w-lg mx-auto">
              Modul Pembelajaran Kolaboratif Berbasis Deep Learning 3M di Desa Sumberduren, Krucil.
            </p>
            <div className="pt-4 border-t border-white/10 max-w-xs mx-auto">
              <p className="text-xs text-white/60 font-mono tracking-widest uppercase">MI Mambaul Ulum</p>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4 max-w-xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-center text-yellow-300 uppercase">IDENTITAS MODUL AJAR</h2>
            <div className="bg-emerald-950/40 p-5 rounded-xl border border-emerald-500/20 space-y-3 font-medium text-sm md:text-base">
              <p className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-emerald-300">Nama Madrasah:</span>
                <span className="text-white text-right">MI Mambaul Ulum Sumberduren</span>
              </p>
              <p className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-emerald-300">Fase / Kelas:</span>
                <span className="text-white text-right">Fase {modul.fase} / {modul.kelas}</span>
              </p>
              <p className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-emerald-300">Mata Pelajaran:</span>
                <span className="text-white text-right font-bold text-emerald-200">{modul.mapel}</span>
              </p>
              <p className="flex justify-between pb-1">
                <span className="text-emerald-300">Alokasi Waktu:</span>
                <span className="text-white text-right">{modul.alokasiWaktu}</span>
              </p>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-4 max-w-2xl mx-auto text-center">
            <h2 className="text-xl md:text-2xl font-bold text-yellow-300 uppercase">CAPAIAN PEMBELAJARAN (CP)</h2>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-inner">
              <p className="text-sm md:text-base italic leading-relaxed text-emerald-100">
                "{modul.capaianPembelajaran}"
              </p>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4 max-w-xl mx-auto text-center">
            <h2 className="text-xl md:text-2xl font-bold text-yellow-300 uppercase">TUJUAN PEMBELAJARAN (TP)</h2>
            <div className="bg-gradient-to-r from-red-950/50 to-emerald-950/50 p-6 rounded-2xl border-2 border-red-800 shadow-lg">
              <p className="text-base md:text-lg font-extrabold text-emerald-200 leading-snug">
                {modul.tujuanPembelajaran}
              </p>
            </div>
            <p className="text-xs text-white/50 italic mt-3">Target SMART disusun kontekstual untuk siswa di lingkungan Sumberduren.</p>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-center text-emerald-300 uppercase flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5 text-yellow-300 animate-pulse" />
              TAHAP 1: MINDFUL
            </h2>
            <p className="text-xs md:text-sm text-center text-white/70 italic">{modul.mindful.deskripsi}</p>
            <div className="bg-emerald-950/30 p-5 rounded-xl border border-emerald-500/20">
              <ul className="space-y-3">
                {modul.mindful.langkah.map((l, i) => (
                  <li key={i} className="flex gap-3 text-xs md:text-sm text-emerald-100">
                    <span className="w-5 h-5 rounded-full bg-red-800 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i+1}</span>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-center text-emerald-300 uppercase flex items-center justify-center gap-2">
              <GraduationCap className="w-5 h-5 text-yellow-300" />
              TAHAP 2: MEANINGFUL
            </h2>
            <p className="text-xs md:text-sm text-center text-white/70 italic">{modul.meaningful.deskripsi}</p>
            <div className="bg-emerald-950/30 p-5 rounded-xl border border-emerald-500/20">
              <ul className="space-y-3">
                {modul.meaningful.langkah.map((l, i) => (
                  <li key={i} className="flex gap-3 text-xs md:text-sm text-emerald-100">
                    <span className="w-5 h-5 rounded-full bg-red-800 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i+1}</span>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-center text-emerald-300 uppercase flex items-center justify-center gap-2">
              <Smile className="w-5 h-5 text-yellow-300" />
              TAHAP 3: JOYFUL
            </h2>
            <p className="text-xs md:text-sm text-center text-white/70 italic">{modul.joyful.deskripsi}</p>
            <div className="bg-emerald-950/30 p-5 rounded-xl border border-emerald-500/20">
              <ul className="space-y-3">
                {modul.joyful.langkah.map((l, i) => (
                  <li key={i} className="flex gap-3 text-xs md:text-sm text-emerald-100">
                    <span className="w-5 h-5 rounded-full bg-red-800 text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">{i+1}</span>
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      case 7:
        return (
          <div className="space-y-4 max-w-xl mx-auto text-center">
            <h2 className="text-xl md:text-2xl font-bold text-yellow-300 uppercase">DIFERENSIASI INKLUSIF</h2>
            <div className="bg-red-950/30 p-6 rounded-2xl border border-red-800/40 text-left">
              <p className="text-xs font-bold text-red-300 uppercase tracking-wider mb-2">Modifikasi Kebutuhan Khusus:</p>
              <p className="text-xs md:text-sm text-emerald-100 leading-relaxed">
                {modul.diferensiasiABK}
              </p>
            </div>
            <p className="text-[10px] text-white/40">Inklusi memastikan seluruh ustadz di MI Mambaul Ulum melayani peserta didik setara.</p>
          </div>
        );
      case 8:
        return (
          <div className="space-y-4 max-w-xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-center text-yellow-300 uppercase">TEKNIK ASESMEN</h2>
            <div className="space-y-3 text-xs md:text-sm">
              <div className="bg-emerald-950/30 p-3 rounded-lg border border-emerald-500/10">
                <strong className="text-emerald-300 block">Diagnostik (Sebelum Belajar):</strong>
                <span className="text-white/90">{modul.asesmenDiagnostik}</span>
              </div>
              <div className="bg-emerald-950/30 p-3 rounded-lg border border-emerald-500/10">
                <strong className="text-emerald-300 block">Formatif (Proses Pembelajaran):</strong>
                <span className="text-white/90">{modul.asesmenFormatif}</span>
              </div>
              <div className="bg-emerald-950/30 p-3 rounded-lg border border-emerald-500/10">
                <strong className="text-emerald-300 block">Sumatif (Evaluasi Akhir):</strong>
                <span className="text-white/90">{modul.asesmenSumatif}</span>
              </div>
            </div>
          </div>
        );
      case 9:
        return (
          <div className="space-y-3 max-w-2xl mx-auto">
            <h2 className="text-lg md:text-xl font-bold text-center text-yellow-300 uppercase">RUBRIK PENILAIAN</h2>
            <div className="overflow-x-auto bg-zinc-950/60 rounded-xl border border-white/10 p-2">
              <table className="w-full text-[9px] md:text-xs text-left text-white/90">
                <thead>
                  <tr className="border-b border-white/20 text-emerald-300">
                    <th className="p-2 font-bold">Kriteria</th>
                    <th className="p-2 font-bold">Skor 1 (Bimbingan)</th>
                    <th className="p-2 font-bold">Skor 3 (Baik)</th>
                    <th className="p-2 font-bold">Skor 4 (Sangat Baik)</th>
                  </tr>
                </thead>
                <tbody>
                  {modul.rubrik.map((r, idx) => (
                    <tr key={idx} className="border-b border-white/5">
                      <td className="p-2 font-bold text-red-300">{r.kriteria.split(" (")[0]}</td>
                      <td className="p-2 text-white/70">{r.skor1.slice(0, 45)}...</td>
                      <td className="p-2 text-white/70">{r.skor3.slice(0, 45)}...</td>
                      <td className="p-2 text-yellow-300 font-bold">{r.skor4.slice(0, 45)}...</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 10:
        return (
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-xl md:text-2xl font-bold text-center text-yellow-300 uppercase flex items-center justify-center gap-2">
              <HelpCircle className="w-5 h-5 text-red-400" />
              LKPD SISWA KONTEKSTUAL
            </h2>
            <div className="bg-emerald-950/20 p-5 rounded-xl border border-red-800/20 max-h-[250px] overflow-y-auto space-y-3 text-xs md:text-sm">
              <p><strong>Kegiatan:</strong> {modul.lkpd.judul}</p>
              <p><strong>Tujuan:</strong> {modul.lkpd.tujuan}</p>
              <div>
                <strong>Langkah Utama di Sumberduren:</strong>
                <ol className="list-decimal pl-4 space-y-1 mt-1 text-white/80">
                  {modul.lkpd.langkahKerja.map((l, i) => <li key={i}>{l}</li>)}
                </ol>
              </div>
            </div>
          </div>
        );
      case 11:
        return (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-red-800 rounded-full border border-emerald-400 flex items-center justify-center mx-auto shadow-lg">
              <Smile className="w-10 h-10 text-emerald-100" />
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-yellow-300 uppercase tracking-tight">
              SLIDE SELESAI
            </h1>
            <p className="text-sm md:text-base text-emerald-100 leading-relaxed max-w-md mx-auto">
              "Mendidik dengan Hati, Berpijak pada Tradisi Agraris, Menggapai Kemuliaan Akhlak Islamiah."
            </p>
            <p className="text-xs text-white/40">Desa Sumberduren, Kecamatan Krucil, Probolinggo</p>
          </div>
        );
      default:
        return null;
    }
  };

  const currentTheme = currentSlide === 0 || currentSlide === 11 
    ? "from-emerald-900 via-emerald-950 to-red-950" 
    : "from-zinc-900 to-zinc-950";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-2 sm:p-4">
        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className={`relative flex flex-col justify-between w-full max-w-4xl h-full max-h-[500px] md:max-h-[600px] rounded-2xl overflow-hidden bg-gradient-to-br ${currentTheme} border border-red-800/40 shadow-2xl`}
        >
          {/* Top Bar */}
          <div className="flex justify-between items-center px-4 py-3 bg-black/30 border-b border-white/5 text-white">
            <div className="flex items-center gap-2">
              <Presentation className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold tracking-wider uppercase text-emerald-200">
                PPTX Slide Mode - {modul.mapel} Fase {modul.fase}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 text-white transition-colors"
              title="Tutup Presentasi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Dynamic Slide Content Window */}
          <div className="flex-grow flex items-center justify-center px-6 py-8 md:px-12 text-white overflow-y-auto">
            <div className="w-full">
              {renderSlideContent()}
            </div>
          </div>

          {/* Bottom Bar Navigation */}
          <div className="flex justify-between items-center px-4 py-3 bg-black/40 border-t border-white/5 text-white">
            <button
              onClick={handlePrev}
              disabled={currentSlide === 0}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentSlide === 0
                  ? "opacity-30 cursor-not-allowed bg-transparent"
                  : "bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-800"
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            <span className="text-xs font-mono text-zinc-400">
              Slide <span className="text-emerald-400 font-bold">{currentSlide + 1}</span> dari <span className="font-bold">{totalSlides}</span>
            </span>

            <button
              onClick={handleNext}
              disabled={currentSlide === totalSlides - 1}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                currentSlide === totalSlides - 1
                  ? "opacity-30 cursor-not-allowed bg-transparent"
                  : "bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-800"
              }`}
            >
              Selanjutnya
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
