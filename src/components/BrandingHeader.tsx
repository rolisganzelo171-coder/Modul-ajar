/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { School, MapPin, Leaf, BookOpen } from "lucide-react";

export default function BrandingHeader() {
  return (
    <header className="relative overflow-hidden mi-header border-b border-zinc-200/20 shadow-lg">
      {/* Islamic geometric pattern overlay effect */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          {/* Emblem Badge */}
          <div className="flex items-center justify-center w-12 h-12 bg-white text-emerald-800 rounded-full border border-emerald-300 shadow-inner shrink-0 transform hover:rotate-12 transition-transform">
            <School className="w-6 h-6 text-emerald-800" />
          </div>

          <div>
            {/* Institution Branding Names */}
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold tracking-wide text-white uppercase leading-tight drop-shadow-sm">
              MI MAMBAUL ULUM SUMBERDUREN
            </h1>
            
            <p className="flex items-center justify-center sm:justify-start gap-1 mt-1 text-xs font-semibold text-emerald-200 opacity-90">
              <MapPin className="w-3.5 h-3.5 text-red-300 shrink-0" />
              Krucil, Probolinggo, Jawa Timur
            </p>
          </div>
        </div>

        {/* Philosophy taglines & indicators */}
        <div className="flex flex-col items-center sm:items-end gap-2">
          <div className="flex gap-1.5">
            <div className="bg-white/20 px-2.5 py-1 rounded text-[10px] uppercase font-bold border border-white/30 text-white">
              Deep Learning 3M Engine
            </div>
            <div className="bg-yellow-500 text-emerald-950 px-2.5 py-1 rounded text-[10px] uppercase font-bold shadow-sm">
              Aplikasi Guru v1.0
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-1.5 text-[9px] sm:text-[10px] text-emerald-100/90 font-medium">
            <span className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded border border-white/15">
              <Leaf className="w-3 h-3 text-emerald-300" />
              Sawah Tebu
            </span>
            <span className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded border border-white/15">
              <BookOpen className="w-3 h-3 text-red-300" />
              Deep Learning 3M
            </span>
            <span className="flex items-center gap-1 bg-white/10 px-2 py-0.5 rounded border border-white/15">
              <span className="text-red-400 font-bold">♥</span>
              Madura-Jawa
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
