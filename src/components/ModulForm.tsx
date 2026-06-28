/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { FaseKey, MapelKey } from "../types";
import { FASE_LIST, MAPEL_LIST, SUGGESTED_THEMES } from "../data";
import { Sparkles, Info, HelpCircle, GraduationCap, BookOpen, Clock, Building2 } from "lucide-react";

interface ModulFormProps {
  onGenerate: (params: {
    tema: string;
    selectedFases: FaseKey[];
    selectedMapels: MapelKey[];
    alokasiWaktu: number;
    generateAll48: boolean;
  }) => void;
  isGenerating: boolean;
}

export default function ModulForm({ onGenerate, isGenerating }: ModulFormProps) {
  const [tema, setTema] = useState("Pemanfaatan Sawah Tebu Sumberduren");
  const [selectedFases, setSelectedFases] = useState<FaseKey[]>(["A", "B", "C"]);
  const [selectedMapels, setSelectedMapels] = useState<MapelKey[]>([
    "PAI", "PPKN", "IND", "MAT", "IPAS", "PJOK", "SENI", "ENG"
  ]);
  const [alokasiWaktu, setAlokasiWaktu] = useState(105); // default 3 x 35 mins

  const handleFaseToggle = (key: FaseKey) => {
    setSelectedFases((prev) =>
      prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]
    );
  };

  const handleMapelToggle = (key: MapelKey) => {
    setSelectedMapels((prev) =>
      prev.includes(key) ? prev.filter((m) => m !== key) : [...prev, key]
    );
  };

  const handleSelectAllFases = () => {
    if (selectedFases.length === FASE_LIST.length) {
      setSelectedFases([]);
    } else {
      setSelectedFases(FASE_LIST.map(f => f.key));
    }
  };

  const handleSelectAllMapels = () => {
    if (selectedMapels.length === MAPEL_LIST.length) {
      setSelectedMapels([]);
    } else {
      setSelectedMapels(MAPEL_LIST.map(m => m.key));
    }
  };

  const handleSubmit = (e: React.FormEvent, generateAll48: boolean) => {
    e.preventDefault();
    if (selectedFases.length === 0 || selectedMapels.length === 0) {
      alert("Harap pilih minimal satu Fase dan satu Mata Pelajaran!");
      return;
    }
    onGenerate({
      tema,
      selectedFases,
      selectedMapels,
      alokasiWaktu,
      generateAll48
    });
  };

  return (
    <div className="glass-card rounded-xl shadow-sm border border-emerald-100 overflow-hidden">
      {/* Form Header */}
      <div className="mi-header px-4 py-3 border-b border-emerald-900/30 flex items-center justify-between text-white">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
          <h2 className="text-xs sm:text-sm font-bold tracking-wide uppercase">
            Formulir Konfigurasi Modul Ajar
          </h2>
        </div>
        <div className="text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono font-bold">CONFIG PANEL</div>
      </div>

      <form className="p-4 space-y-4" onSubmit={(e) => handleSubmit(e, false)}>
        {/* Row 1: Locked School Name */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-emerald-950 uppercase tracking-tighter flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-emerald-700" />
            Nama Madrasah (Terkunci)
          </label>
          <input
            type="text"
            value="MI Mambaul Ulum Sumberduren"
            disabled
            className="w-full bg-slate-100 border border-slate-200 text-xs p-2 rounded border font-semibold text-slate-500 cursor-not-allowed"
            id="nama-madrasah"
          />
        </div>

        {/* Row 2: Manual Theme input */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-emerald-950 uppercase tracking-tighter flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
            Tema / Proyek Pembelajaran
          </label>
          <input
            type="text"
            value={tema}
            onChange={(e) => setTema(e.target.value)}
            placeholder="Ketik tema kontekstual..."
            required
            className="w-full bg-white border border-slate-200 text-xs p-2 rounded focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all shadow-inner"
            id="tema-proyek"
          />
          
          {/* Theme Suggestions */}
          <div className="space-y-1 pt-0.5">
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Saran Tema Kontekstual Sumberduren:</p>
            <div className="flex flex-wrap gap-1">
              {SUGGESTED_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setTema(theme.title)}
                  className={`text-[9px] font-semibold px-2 py-1 rounded transition-all ${
                    tema === theme.title
                      ? "bg-emerald-50 border border-emerald-500 text-emerald-800 font-bold"
                      : "bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {theme.title.split(" ").slice(0, 3).join(" ")}...
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Row 3: Choose Level (Fase) */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold text-emerald-950 uppercase tracking-tighter flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-700" />
              Pilih Fase Sasaran
            </label>
            <button
              type="button"
              onClick={handleSelectAllFases}
              className="text-[9px] font-bold text-emerald-700 hover:text-emerald-900 uppercase tracking-wider underline transition-colors"
            >
              {selectedFases.length === FASE_LIST.length ? "Hapus Semua" : "Pilih Semua"}
            </button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
            {FASE_LIST.map((fase) => {
              const isChecked = selectedFases.includes(fase.key);
              return (
                <label
                  key={fase.key}
                  className={`flex items-center gap-2 text-[11px] p-2 bg-white border rounded hover:bg-emerald-50/50 transition-colors cursor-pointer ${
                    isChecked
                      ? "bg-emerald-50/60 border-emerald-500 text-emerald-900 font-semibold"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleFaseToggle(fase.key)}
                    className="w-3.5 h-3.5 accent-emerald-700 rounded cursor-pointer"
                  />
                  <div className="text-left leading-tight">
                    <p className="font-bold">{fase.label}</p>
                    <p className="text-[9px] text-slate-400 font-medium">MI Mambaul Ulum</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Row 4: Choose Mapel */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-[10px] font-bold text-emerald-950 uppercase tracking-tighter flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
              Pilih Mata Pelajaran
            </label>
            <button
              type="button"
              onClick={handleSelectAllMapels}
              className="text-[9px] font-bold text-emerald-700 hover:text-emerald-900 uppercase tracking-wider underline transition-colors"
            >
              {selectedMapels.length === MAPEL_LIST.length ? "Hapus Semua" : "Pilih Semua"}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {MAPEL_LIST.map((mapel) => {
              const isChecked = selectedMapels.includes(mapel.key);
              return (
                <label
                  key={mapel.key}
                  className={`flex items-center gap-1.5 text-[10px] p-1.5 bg-white border rounded hover:bg-emerald-50/50 transition-colors cursor-pointer ${
                    isChecked
                      ? "bg-emerald-50/60 border-emerald-500 text-emerald-900 font-semibold"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleMapelToggle(mapel.key)}
                    className="w-3 h-3 accent-emerald-700 rounded cursor-pointer"
                  />
                  <span className="font-semibold leading-tight">{mapel.label}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Row 5: Alokasi Waktu */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-emerald-950 uppercase tracking-tighter flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-emerald-700" />
            Alokasi Waktu (Menit)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={alokasiWaktu}
              onChange={(e) => setAlokasiWaktu(Math.max(10, parseInt(e.target.value) || 0))}
              className="w-20 border border-slate-200 text-xs p-1.5 rounded focus:ring-1 focus:ring-emerald-500 outline-none shadow-sm font-bold"
              id="alokasi-waktu"
            />
            <span className="text-[11px] text-slate-500 font-medium italic">
              Setara dengan {Math.floor(alokasiWaktu / 35)} JP x 35 Menit (Standar MI)
            </span>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-amber-50 rounded-lg border border-amber-100/60 p-3 flex gap-2.5 text-[11px] text-amber-900 leading-relaxed shadow-sm">
          <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold mb-0.5">Metodologi Deep Learning 3M MI Mambaul Ulum:</p>
            Setiap modul yang dihasilkan secara otomatis terstruktur dalam 3 tahap pembelajaran: <strong className="text-emerald-950">Mindful</strong> (fokus penuh awal), <strong className="text-emerald-950">Meaningful</strong> (pemahaman agraris lokal), dan <strong className="text-emerald-950">Joyful</strong> (gembira/syukur akhir) terintegrasi diferensiasi inklusif (ABK).
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 pt-1">
          {/* Button 1: Generate custom modules selected */}
          <button
            type="submit"
            disabled={isGenerating}
            className="flex-grow flex items-center justify-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 active:scale-95 text-white font-bold text-xs uppercase py-2.5 px-4 rounded-lg shadow border-b-2 border-emerald-900 cursor-pointer transition-transform disabled:opacity-50 disabled:cursor-wait"
          >
            {isGenerating ? (
              <>
                <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Memproses Modul...
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                Buat Modul Ajar Terpilih
              </>
            )}
          </button>

          {/* Button 2: Generate all 48 combination modules (Main custom + automatic sub alternatives) */}
          <button
            type="button"
            onClick={(e) => handleSubmit(e, true)}
            disabled={isGenerating}
            className="sm:w-auto flex items-center justify-center gap-1.5 bg-gradient-to-r from-red-800 to-red-950 hover:from-red-700 hover:to-red-900 active:scale-95 text-white font-bold text-xs uppercase py-2.5 px-4 rounded-lg shadow border-b-2 border-red-950 cursor-pointer transition-all disabled:opacity-50 disabled:cursor-wait"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-bounce" />
            Generate 48 Modul Ajar (Lengkap)
          </button>
        </div>
      </form>
    </div>
  );
}
