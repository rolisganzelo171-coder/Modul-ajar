/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { ModulAjar, FaseKey } from "../types";
import { FASE_LIST } from "../data";
import { triggerDocxDownload, triggerPptxDownload, copyModulToClipboard } from "../utils/exporter";
import { 
  FileText, Presentation, Copy, Check, Eye, ChevronDown, ChevronUp, MapPin, 
  HelpCircle, Info, BookOpen, AlertCircle, Heart, Award, ArrowUpRight 
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ModulPresenterProps {
  modulList: ModulAjar[];
  onOpenSlide: (modul: ModulAjar) => void;
}

export default function ModulPresenter({ modulList, onOpenSlide }: ModulPresenterProps) {
  const [activeFase, setActiveFase] = useState<FaseKey>("B");
  const [expandedModulId, setExpandedModulId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredModulList = modulList.filter((m) => m.fase === activeFase);

  const toggleAccordion = (id: string) => {
    setExpandedModulId((prev) => (prev === id ? null : id));
  };

  const handleCopy = async (modul: ModulAjar) => {
    const success = await copyModulToClipboard(modul);
    if (success) {
      setCopiedId(modul.id);
      setTimeout(() => setCopiedId(null), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Ringkasan */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-emerald-50 border border-emerald-100 p-3.5 rounded-xl shadow-sm">
        <div className="space-y-0.5">
          <h3 className="text-xs font-bold text-emerald-950 uppercase tracking-tight">
            Gudang Modul Ajar Tergenerasi
          </h3>
          <p className="text-[11px] text-emerald-800 font-medium">
            Ditemukan <span className="font-bold text-red-800">{modulList.length} Modul Ajar</span> aktif untuk MI Mambaul Ulum.
          </p>
        </div>
        
        {/* watermark info */}
        <div className="text-[9px] text-zinc-400 font-bold uppercase tracking-widest text-left sm:text-right">
          * MI Mambaul Ulum Sumberduren *
        </div>
      </div>

      {/* 2. TAB SYSTEM (FASE) */}
      <div className="flex bg-white p-1 rounded-lg border border-slate-200 gap-1 shadow-sm max-w-md mx-auto">
        {FASE_LIST.map((fase) => {
          const isActive = activeFase === fase.key;
          const count = modulList.filter((m) => m.fase === fase.key).length;
          return (
            <button
              key={fase.key}
              onClick={() => {
                setActiveFase(fase.key);
                setExpandedModulId(null); // Close accordion on tab switch
              }}
              className={`flex-1 text-center py-1.5 px-2 rounded text-[11px] font-bold uppercase transition-all cursor-pointer ${
                isActive
                  ? "bg-emerald-700 text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
              }`}
            >
              Fase {fase.key}
              <span className={`ml-1 px-1 py-0.5 rounded text-[9px] font-mono font-bold ${isActive ? "bg-emerald-800 text-white" : "bg-slate-100 text-slate-600"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredModulList.length === 0 && (
        <div className="text-center py-12 bg-zinc-50 rounded-3xl border-2 border-dashed border-zinc-200 text-zinc-400">
          <AlertCircle className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
          <p className="text-sm font-semibold">Belum ada modul yang digenerate untuk Fase ini.</p>
          <p className="text-xs text-zinc-400/80 mt-1">Gunakan formulir konfigurasi di atas untuk memulai.</p>
        </div>
      )}

      {/* 3. ACCORDION LIST (MAPEL) */}
      <div className="space-y-4">
        {filteredModulList.map((modul, index) => {
          const isExpanded = expandedModulId === modul.id;
          
          return (
            <div
              key={modul.id}
              className={`border rounded-xl bg-white shadow-sm overflow-hidden transition-all ${
                isExpanded ? "border-emerald-600 ring-1 ring-emerald-600/20 shadow-md" : "border-slate-200 hover:border-slate-300"
              }`}
            >
              {/* Accordion Trigger Header */}
              <button
                onClick={() => toggleAccordion(modul.id)}
                className="w-full text-left p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer bg-slate-50/50 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4 text-emerald-800" />
                  </div>
                  <div className="leading-tight">
                    <span className="text-[9px] font-bold text-red-800 tracking-wider uppercase bg-red-50 px-1.5 py-0.5 rounded border border-red-100">
                      {modul.mapel}
                    </span>
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 mt-1">
                      {modul.tema}
                    </h4>
                    <p className="text-[10px] text-slate-500 font-medium mt-0.5">
                      Fase {modul.fase} • {modul.kelas} • {modul.alokasiWaktu} Menit
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-1.5 shrink-0">
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Accordion Content Body */}
              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="p-3 sm:p-4 border-t border-slate-200 bg-slate-50/20 relative">
                      
                      {/* Subtle watermark background */}
                      <div className="watermark opacity-[0.06]">
                        MI Mambaul Ulum Sumberduren
                      </div>

                      {/* Content layout */}
                      <div className="relative space-y-4">
                        
                        {/* 3.1 ACTION BAR */}
                        <div className="flex flex-wrap gap-1.5 pb-3 border-b border-slate-200">
                          {/* Word export */}
                          <button
                            onClick={() => triggerDocxDownload(modul)}
                            className="flex-1 min-w-[100px] flex items-center justify-center gap-1 px-2.5 py-1.5 rounded text-[10px] font-bold uppercase bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer transition-colors shadow-sm"
                            title="Unduh File Word (.docx)"
                          >
                            <FileText className="w-3.5 h-3.5 shrink-0" />
                            Docx
                          </button>
                          
                          {/* PPTX/HTML Slide show export */}
                          <button
                            onClick={() => triggerPptxDownload(modul)}
                            className="flex-1 min-w-[100px] flex items-center justify-center gap-1 px-2.5 py-1.5 rounded text-[10px] font-bold uppercase bg-rose-800 hover:bg-rose-900 text-white cursor-pointer transition-colors shadow-sm"
                            title="Unduh Slide Presentasi (.html)"
                          >
                            <Presentation className="w-3.5 h-3.5 shrink-0" />
                            Pptx
                          </button>

                          {/* Present directly inside app */}
                          <button
                            onClick={() => onOpenSlide(modul)}
                            className="flex-grow flex items-center justify-center gap-1 px-2.5 py-1.5 rounded text-[10px] font-bold uppercase bg-slate-800 hover:bg-black text-white cursor-pointer transition-colors shadow-sm"
                            title="Buka Slide Mengajar"
                          >
                            <Eye className="w-3.5 h-3.5 shrink-0" />
                            Buka Slide
                          </button>

                          {/* Copy to clipboard */}
                          <button
                            onClick={() => handleCopy(modul)}
                            className={`flex-1 min-w-[100px] flex items-center justify-center gap-1 px-2.5 py-1.5 rounded text-[10px] font-bold uppercase transition-all shadow-sm cursor-pointer ${
                              copiedId === modul.id
                                ? "bg-slate-900 text-emerald-400 font-bold"
                                : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {copiedId === modul.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                Tersalin
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                                Salin Teks
                              </>
                            )}
                          </button>
                        </div>

                        {/* 3.2 DETAILED CONTENT SECTIONS */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          
                          {/* Col 1 & 2: Main steps */}
                          <div className="md:col-span-2 space-y-4">
                            {/* Identitas section */}
                            <div className="bg-emerald-50/50 p-3.5 rounded-lg border border-emerald-100 shadow-inner">
                              <h5 className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider mb-2">
                                I. Informasi & Sasaran Capaian
                              </h5>
                              <table className="text-[11px] w-full">
                                <tbody>
                                  <tr className="border-b border-emerald-100/50">
                                    <td className="py-1 text-slate-500">Kelas/Fase</td>
                                    <td className="py-1 font-bold">{modul.kelas} / Fase {modul.fase}</td>
                                  </tr>
                                  <tr className="border-b border-emerald-100/50">
                                    <td className="py-1 text-slate-500">Alokasi Waktu</td>
                                    <td className="py-1 font-bold">{modul.alokasiWaktu}</td>
                                  </tr>
                                  <tr className="border-b border-emerald-100/50">
                                    <td className="py-1 text-slate-500">Capaian Pembelajaran</td>
                                    <td className="py-1 font-medium italic text-slate-700">"{modul.capaianPembelajaran}"</td>
                                  </tr>
                                  <tr>
                                    <td className="py-1 text-slate-500">Tujuan SMART</td>
                                    <td className="py-1 font-bold text-emerald-900">{modul.tujuanPembelajaran}</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>

                            {/* 3M DEEP LEARNING STEPS */}
                            <div className="space-y-3">
                              <h5 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                                II. Langkah Pembelajaran 3M Kontekstual
                              </h5>

                              {/* 3M #1: MINDFUL */}
                              <div className="border-l-4 border-emerald-600 bg-emerald-50/30 p-3 flex flex-col rounded-r">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">1</span>
                                  <span className="font-black text-emerald-900 text-xs uppercase">Mindful</span>
                                  <span className="text-[9px] text-zinc-400 font-semibold">• Fokus Emosional-Spritual</span>
                                </div>
                                <p className="text-[11px] font-medium text-slate-600 mb-1.5 italic">"{modul.mindful.deskripsi}"</p>
                                <ol className="list-decimal pl-4 text-[11px] space-y-1 text-slate-600">
                                  {modul.mindful.langkah.map((l, i) => <li key={i}>{l}</li>)}
                                </ol>
                              </div>

                              {/* 3M #2: MEANINGFUL */}
                              <div className="border-l-4 border-rose-600 bg-rose-50/30 p-3 flex flex-col rounded-r">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="w-5 h-5 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] font-bold">2</span>
                                  <span className="font-black text-rose-900 text-xs uppercase">Meaningful</span>
                                  <span className="text-[9px] text-zinc-400 font-semibold">• Konstruksi Berpikir Agraris</span>
                                </div>
                                <p className="text-[11px] font-medium text-slate-600 mb-1.5 italic">"{modul.meaningful.deskripsi}"</p>
                                <ol className="list-decimal pl-4 text-[11px] space-y-1 text-slate-600">
                                  {modul.meaningful.langkah.map((l, i) => <li key={i}>{l}</li>)}
                                </ol>
                              </div>

                              {/* 3M #3: JOYFUL */}
                              <div className="border-l-4 border-amber-600 bg-amber-50/30 p-3 flex flex-col rounded-r">
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center text-[10px] font-bold">3</span>
                                  <span className="font-black text-amber-900 text-xs uppercase">Joyful</span>
                                  <span className="text-[9px] text-zinc-400 font-semibold">• Gembira & Syukur Bersama</span>
                                </div>
                                <p className="text-[11px] font-medium text-slate-600 mb-1.5 italic">"{modul.joyful.deskripsi}"</p>
                                <ol className="list-decimal pl-4 text-[11px] space-y-1 text-slate-600">
                                  {modul.joyful.langkah.map((l, i) => <li key={i}>{l}</li>)}
                                </ol>
                              </div>
                            </div>
                          </div>

                          {/* Col 3: Sidebar assessments, inclusions, rubrics */}
                          <div className="space-y-4">
                            {/* Diferensiasi ABK */}
                            <div className="bg-rose-50/40 p-3 rounded-lg border border-rose-100/60 space-y-1 text-xs">
                              <h5 className="font-bold text-red-950 uppercase tracking-wide flex items-center gap-1">
                                <Heart className="w-3.5 h-3.5 text-red-600 animate-pulse" />
                                III. Diferensiasi ABK
                              </h5>
                              <p className="text-red-900 leading-relaxed font-semibold text-[11px]">
                                {modul.diferensiasiABK}
                              </p>
                            </div>

                            {/* Asesmen */}
                            <div className="bg-white p-3 rounded-lg border border-slate-200 space-y-2 shadow-sm text-[11px]">
                              <h5 className="font-bold text-emerald-950 uppercase tracking-wide border-b border-slate-100 pb-1">
                                IV. Rencana Asesmen
                              </h5>
                              <p className="leading-tight"><strong className="text-emerald-900">Diagnostik:</strong> {modul.asesmenDiagnostik}</p>
                              <p className="leading-tight"><strong className="text-emerald-900">Formatif:</strong> {modul.asesmenFormatif}</p>
                              <p className="leading-tight"><strong className="text-emerald-900">Sumatif:</strong> {modul.asesmenSumatif}</p>
                            </div>

                            {/* Rubrics brief */}
                            <div className="bg-white p-3 rounded-lg border border-slate-200 space-y-2 shadow-sm text-[11px]">
                              <h5 className="font-bold text-emerald-950 uppercase tracking-wide flex items-center gap-1 border-b border-slate-100 pb-1">
                                <Award className="w-3.5 h-3.5 text-red-700" />
                                V. Indikator Rubrik
                              </h5>
                              <div className="space-y-1.5">
                                {modul.rubrik.map((r, i) => (
                                  <div key={i} className="border-b border-slate-50 pb-1 last:border-0 last:pb-0">
                                    <p className="font-bold text-slate-800 text-[10px]">{r.kriteria.split(" (")[0]}</p>
                                    <p className="text-[9px] text-slate-500 mt-0.5"><span className="text-emerald-700 font-bold">Skor 4:</span> {r.skor4.slice(0, 40)}...</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* 3.3 LKPD & READING APPENDICES */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                          
                          {/* LKPD */}
                          <div className="p-3 border border-slate-200 rounded-lg bg-slate-50 space-y-2">
                            <h5 className="text-[10px] font-bold text-slate-500 uppercase flex items-center justify-between border-b border-slate-200 pb-1.5">
                              <span>Lembar Kerja Siswa (LKPD)</span>
                              <span className="text-[9px] bg-red-100 text-red-950 px-1.5 py-0.5 rounded border border-red-200 font-bold font-mono">LAMPIRAN A</span>
                            </h5>
                            <div className="space-y-1.5 text-[11px]">
                              <p className="font-bold text-emerald-900">{modul.lkpd.judul}</p>
                              <p className="text-slate-600"><strong className="text-slate-800">Tujuan:</strong> {modul.lkpd.tujuan}</p>
                              <div className="pt-1">
                                <strong className="text-slate-800 text-[10px] uppercase block">Langkah Kerja Lapangan:</strong>
                                <ol className="list-decimal pl-4 mt-0.5 space-y-0.5 text-slate-600 font-medium">
                                  {modul.lkpd.langkahKerja.slice(0, 3).map((l, i) => <li key={i}>{l}</li>)}
                                </ol>
                              </div>
                              <div className="pt-1">
                                <strong className="text-slate-800 text-[10px] uppercase block">Pertanyaan Diskusi:</strong>
                                <ul className="list-disc pl-4 mt-0.5 space-y-0.5 text-slate-600 font-medium">
                                  {modul.lkpd.pertanyaanDiskusi.slice(0, 2).map((q, i) => <li key={i}>{q}</li>)}
                                </ul>
                              </div>
                            </div>
                          </div>

                          {/* Bahan Bacaan */}
                          <div className="p-3 border border-slate-200 rounded-lg bg-emerald-50/10 space-y-2">
                            <h5 className="text-[10px] font-bold text-emerald-950 uppercase flex items-center justify-between border-b border-slate-200/50 pb-1.5">
                              <span>Bahan Bacaan (Krucil Contextual)</span>
                              <span className="text-[9px] bg-emerald-100 text-emerald-950 px-1.5 py-0.5 rounded border border-emerald-200 font-bold font-mono">LAMPIRAN B</span>
                            </h5>
                            <div className="max-h-[160px] overflow-y-auto text-[10px] leading-relaxed text-slate-600 text-justify space-y-1.5 pr-1 custom-scrollbar">
                              <p className="whitespace-pre-line font-medium">{modul.bahanBacaan}</p>
                            </div>
                          </div>

                        </div>

                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
