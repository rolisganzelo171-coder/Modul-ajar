/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type FaseKey = "A" | "B" | "C";
export type MapelKey = "PAI" | "PPKN" | "IND" | "MAT" | "IPAS" | "PJOK" | "SENI" | "ENG";

export interface FaseInfo {
  key: FaseKey;
  label: string;
  kelas: string;
}

export interface MapelInfo {
  key: MapelKey;
  label: string;
}

export interface RubrikItem {
  kriteria: string;
  skor1: string; // Perlu Bimbingan
  skor2: string; // Cukup
  skor3: string; // Baik
  skor4: string; // Sangat Baik
}

export interface ModulAjar {
  id: string;
  fase: FaseKey;
  kelas: string;
  mapel: string;
  tema: string;
  alokasiWaktu: string;
  capaianPembelajaran: string;
  tujuanPembelajaran: string;
  
  // 3M Deep Learning
  mindful: {
    deskripsi: string;
    langkah: string[];
  };
  meaningful: {
    deskripsi: string;
    langkah: string[];
  };
  joyful: {
    deskripsi: string;
    langkah: string[];
  };
  
  // Diferensiasi ABK
  diferensiasiABK: string;
  
  // Asesmen
  asesmenDiagnostik: string;
  asesmenFormatif: string;
  asesmenSumatif: string;
  rubrik: RubrikItem[];
  
  // Lampiran
  lkpd: {
    judul: string;
    tujuan: string;
    alatBahan: string[];
    langkahKerja: string[];
    pertanyaanDiskusi: string[];
  };
  bahanBacaan: string; // Minimal 200 kata, kontekstual Sumberduren & Krucil
}

export interface ThemeSuggestion {
  id: string;
  title: string;
  description: string;
  context: string; // specific location details
}
