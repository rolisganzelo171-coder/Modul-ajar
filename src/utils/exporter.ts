/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ModulAjar } from "../types";

// Convert a ModulAjar into a beautifully styled, print-ready Word HTML template
export function generateWordHtml(modul: ModulAjar): string {
  const rubrikRows = modul.rubrik
    .map(
      (r) => `
    <tr>
      <td style="border: 1px solid #7f1d1d; padding: 10px; font-weight: bold; background-color: #f0fdf4;">${r.kriteria}</td>
      <td style="border: 1px solid #7f1d1d; padding: 10px; font-size: 11pt; color: #555;">${r.skor1}</td>
      <td style="border: 1px solid #7f1d1d; padding: 10px; font-size: 11pt; color: #555;">${r.skor2}</td>
      <td style="border: 1px solid #7f1d1d; padding: 10px; font-size: 11pt; color: #555;">${r.skor3}</td>
      <td style="border: 1px solid #7f1d1d; padding: 10px; font-size: 11pt; color: #111; font-weight: 500;">${r.skor4}</td>
    </tr>`
    )
    .join("");

  const mindfulSteps = modul.mindful.langkah.map((l) => `<li>${l}</li>`).join("");
  const meaningfulSteps = modul.meaningful.langkah.map((l) => `<li>${l}</li>`).join("");
  const joyfulSteps = modul.joyful.langkah.map((l) => `<li>${l}</li>`).join("");

  const lkpdAlatBahan = modul.lkpd.alatBahan.map((i) => `<li>${i}</li>`).join("");
  const lkpdLangkah = modul.lkpd.langkahKerja.map((i) => `<li>${i}</li>`).join("");
  const lkpdDiskusi = modul.lkpd.pertanyaanDiskusi.map((i) => `<li>${i}</li>`).join("");

  return `
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8">
  <title>${modul.mapel} - Fase ${modul.fase}</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    body {
      font-family: 'Times New Roman', Times, serif;
      line-height: 1.6;
      color: #111111;
      padding: 20px;
    }
    .header-table {
      width: 100%;
      border-collapse: collapse;
      border: none;
      margin-bottom: 25px;
      border-bottom: 3px double #7f1d1d;
    }
    .header-logo {
      width: 80px;
      text-align: center;
      vertical-align: middle;
    }
    .header-text {
      text-align: center;
      vertical-align: middle;
      padding-left: 15px;
    }
    .header-title {
      font-size: 16pt;
      font-weight: bold;
      color: #065f46;
      margin: 0;
      text-transform: uppercase;
    }
    .header-subtitle {
      font-size: 10pt;
      font-style: italic;
      color: #7f1d1d;
      margin: 5px 0 0 0;
    }
    .section-title {
      font-size: 14pt;
      font-weight: bold;
      color: #065f46;
      border-bottom: 1.5px solid #7f1d1d;
      padding-bottom: 3px;
      margin-top: 25px;
      margin-bottom: 10px;
      text-transform: uppercase;
    }
    .identitas-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
    }
    .identitas-table td {
      padding: 6px;
      vertical-align: top;
      border: none;
    }
    .identitas-label {
      font-weight: bold;
      width: 180px;
      color: #7f1d1d;
    }
    .identitas-separator {
      width: 10px;
    }
    .table-3m {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
      margin-bottom: 20px;
    }
    .table-3m th {
      background-color: #065f46;
      color: #ffffff;
      font-weight: bold;
      padding: 10px;
      border: 1px solid #7f1d1d;
      text-align: left;
    }
    .table-3m td {
      border: 1px solid #7f1d1d;
      padding: 10px;
      vertical-align: top;
    }
    .rubrik-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
      margin-bottom: 20px;
    }
    .rubrik-table th {
      background-color: #7f1d1d;
      color: #ffffff;
      font-weight: bold;
      padding: 8px;
      border: 1px solid #7f1d1d;
      font-size: 10.5pt;
    }
    .badge {
      background-color: #f0fdf4;
      border-left: 3px solid #065f46;
      padding: 8px 12px;
      margin-bottom: 15px;
      font-style: italic;
    }
    .watermark-footer {
      font-size: 9pt;
      color: #999999;
      text-align: center;
      margin-top: 40px;
      border-top: 1px solid #e5e7eb;
      padding-top: 8px;
    }
    ul, ol {
      margin-top: 5px;
      margin-bottom: 10px;
      padding-left: 20px;
    }
    li {
      margin-bottom: 5px;
    }
  </style>
</head>
<body>

  <!-- KOP SURAT MADRASAH -->
  <table class="header-table">
    <tr>
      <td class="header-text">
        <div class="header-title">MI Mambaul Ulum Sumberduren</div>
        <div style="font-size: 11pt; font-weight: bold; color: #111;">Kecamatan Krucil, Kabupaten Probolinggo, Jawa Timur</div>
        <div class="header-subtitle">Dukungan Pembelajaran Kontekstual Lingkungan Pedesaan, Agraris, dan Budaya Madura-Jawa</div>
      </td>
    </tr>
  </table>

  <!-- WATERMARK -->
  <div style="text-align: right; font-size: 8pt; color: #7f1d1d; font-weight: bold; margin-bottom: 10px;">
    * MI Mambaul Ulum Sumberduren *
  </div>

  <div style="text-align: center; margin-bottom: 20px;">
    <h2 style="color: #7f1d1d; margin: 0; font-size: 16pt; text-transform: uppercase;">MODUL AJAR DEEP LEARNING (3M)</h2>
    <div style="font-size: 11pt; font-weight: bold;">Mata Pelajaran: ${modul.mapel} | Fase ${modul.fase}</div>
  </div>

  <!-- A. IDENTITAS MODUL -->
  <div class="section-title">I. Identitas Umum & Capaian</div>
  <table class="identitas-table">
    <tr>
      <td class="identitas-label">Nama Madrasah</td>
      <td class="identitas-separator">:</td>
      <td>MI Mambaul Ulum Sumberduren</td>
    </tr>
    <tr>
      <td class="identitas-label">Fase / Kelas</td>
      <td class="identitas-separator">:</td>
      <td>Fase ${modul.fase} / ${modul.kelas}</td>
    </tr>
    <tr>
      <td class="identitas-label">Mata Pelajaran</td>
      <td class="identitas-separator">:</td>
      <td>${modul.mapel}</td>
    </tr>
    <tr>
      <td class="identitas-label">Tema / Proyek Utama</td>
      <td class="identitas-separator">:</td>
      <td><strong>${modul.tema}</strong></td>
    </tr>
    <tr>
      <td class="identitas-label">Alokasi Waktu</td>
      <td class="identitas-separator">:</td>
      <td>${modul.alokasiWaktu}</td>
    </tr>
  </table>

  <div style="background-color: #fafafa; border: 1px solid #e5e7eb; padding: 12px; margin-bottom: 20px;">
    <p style="margin: 0 0 8px 0;"><strong>Capaian Pembelajaran (CP):</strong></p>
    <p style="margin: 0 0 12px 0; font-style: italic; color: #333;">"${modul.capaianPembelajaran}"</p>
    <p style="margin: 0 0 8px 0;"><strong>Tujuan Pembelajaran (TP SMART):</strong></p>
    <p style="margin: 0; font-weight: bold; color: #065f46;">${modul.tujuanPembelajaran}</p>
  </div>

  <!-- B. LANGKAH PEMBELAJARAN DEEP LEARNING 3M -->
  <div class="section-title">II. Langkah Pembelajaran Deep Learning 3M</div>
  <p style="margin: 0 0 10px 0; font-size: 11pt; font-style: italic; color: #666;">
    Pembelajaran dirancang secara holistik menggunakan pendekatan 3M khas MI Mambaul Ulum Sumberduren yang mengakar pada ekologi lokal Krucil.
  </p>

  <table class="table-3m">
    <tr>
      <th style="width: 25%;">Tahapan 3M</th>
      <th>Aktivitas Pembelajaran Kontekstual (Sumberduren & Krucil)</th>
    </tr>
    <tr>
      <td>
        <strong style="color: #065f46; font-size: 12pt;">1. MINDFUL</strong><br/>
        <span style="font-size: 9pt; color: #666;">Kesadaran Penuh & Kesiapan Mental</span>
      </td>
      <td>
        <p style="margin: 0 0 8px 0; font-weight: bold; color: #7f1d1d;">${modul.mindful.deskripsi}</p>
        <ol style="margin: 0; padding-left: 15px;">
          ${mindfulSteps}
        </ol>
      </td>
    </tr>
    <tr>
      <td>
        <strong style="color: #065f46; font-size: 12pt;">2. MEANINGFUL</strong><br/>
        <span style="font-size: 9pt; color: #666;">Kebermaknaan & Hubungan Agraris</span>
      </td>
      <td>
        <p style="margin: 0 0 8px 0; font-weight: bold; color: #7f1d1d;">${modul.meaningful.deskripsi}</p>
        <ol style="margin: 0; padding-left: 15px;">
          ${meaningfulSteps}
        </ol>
      </td>
    </tr>
    <tr>
      <td>
        <strong style="color: #065f46; font-size: 12pt;">3. JOYFUL</strong><br/>
        <span style="font-size: 9pt; color: #666;">Kegembiraan & Syukur Bersama</span>
      </td>
      <td>
        <p style="margin: 0 0 8px 0; font-weight: bold; color: #7f1d1d;">${modul.joyful.deskripsi}</p>
        <ol style="margin: 0; padding-left: 15px;">
          ${joyfulSteps}
        </ol>
      </td>
    </tr>
  </table>

  <!-- C. DIFERENSIASI ABK -->
  <div class="section-title">III. Desain Diferensiasi Inklusif (ABK)</div>
  <div class="badge">
    <strong>Panduan Guru MI Mambaul Ulum Sumberduren:</strong><br/>
    ${modul.diferensiasiABK}
  </div>

  <!-- D. ASESMEN DAN RUBRIK -->
  <div class="section-title">IV. Rencana Asesmen</div>
  <ul>
    <li><strong>Asesmen Diagnostik (Sebelum Belajar):</strong> ${modul.asesmenDiagnostik}</li>
    <li><strong>Asesmen Formatif (Selama Proses):</strong> ${modul.asesmenFormatif}</li>
    <li><strong>Asesmen Sumatif (Hasil Akhir):</strong> ${modul.asesmenSumatif}</li>
  </ul>

  <h3 style="color: #7f1d1d; margin-top: 15px; margin-bottom: 5px; font-size: 12pt; text-transform: uppercase;">Rubrik Penilaian Hasil Pembelajaran (Skala 1 - 4)</h3>
  <table class="rubrik-table">
    <thead>
      <tr>
        <th style="width: 25%; text-align: left;">Kriteria Penilaian</th>
        <th style="width: 18.75%;">Perlu Bimbingan (Skor 1)</th>
        <th style="width: 18.75%;">Cukup (Skor 2)</th>
        <th style="width: 18.75%;">Baik (Skor 3)</th>
        <th style="width: 18.75%;">Sangat Baik (Skor 4)</th>
      </tr>
    </thead>
    <tbody>
      ${rubrikRows}
    </tbody>
  </table>

  <!-- E. LAMPIRAN -->
  <div class="section-title">V. Lampiran Pembelajaran</div>
  
  <!-- LKPD -->
  <div style="border: 1px solid #7f1d1d; padding: 15px; margin-bottom: 20px; background-color: #fffbfb;">
    <h3 style="color: #7f1d1d; margin: 0 0 10px 0; text-align: center; border-bottom: 1px dashed #7f1d1d; padding-bottom: 5px;">
      LEMBAR KERJA PESERTA DIDIK (LKPD) KONTEKSTUAL
    </h3>
    <p><strong>Judul Kegiatan:</strong> ${modul.lkpd.judul}</p>
    <p><strong>Tujuan Praktik:</strong> ${modul.lkpd.tujuan}</p>
    
    <p><strong>Alat dan Bahan Pendukung:</strong></p>
    <ul>
      ${lkpdAlatBahan}
    </ul>
    
    <p><strong>Langkah-Langkah Kerja Lapangan:</strong></p>
    <ol>
      ${lkpdLangkah}
    </ol>
    
    <p><strong>Bahan Pertanyaan Diskusi Kelompok:</strong></p>
    <ol>
      ${lkpdDiskusi}
    </ol>
  </div>

  <!-- BAHAN BACAAN -->
  <div style="border: 1px solid #065f46; padding: 15px; background-color: #f6fbf9; margin-bottom: 20px;">
    <h3 style="color: #065f46; margin: 0 0 10px 0; text-align: center; border-bottom: 1px dashed #065f46; padding-bottom: 5px;">
      BAHAN BACAAN GURU & PESERTA DIDIK
    </h3>
    <div style="text-align: justify; font-size: 10.5pt; white-space: pre-line;">
      ${modul.bahanBacaan}
    </div>
  </div>

  <!-- WATERMARK FOOTER -->
  <div class="watermark-footer">
    MI Mambaul Ulum Sumberduren, Krucil, Probolinggo | Dibuat untuk mendukung pembelajaran kontekstual lingkungan pedesaan, agraris, dan budaya Madura-Jawa.
  </div>

</body>
</html>
  `;
}

// Downloads the formatted docx
export function triggerDocxDownload(modul: ModulAjar) {
  const content = generateWordHtml(modul);
  const blob = new Blob(['\ufeff' + content], {
    type: "application/msword",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  
  // Format file name safely
  const mapelSafe = modul.mapel.replace(/[^a-zA-Z0-9]/g, "");
  const filename = `Modul_${mapelSafe}_Fase${modul.fase}_MIMambaulUlum.docx`;
  a.download = filename;
  
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Convert ModulAjar into a beautiful standalone HTML Presentation Slideshow file (representing PPTX)
// Utilizing a clean, stunning green-maroon full-screen slide engine that can run directly on mobile/browser
export function generatePptxHtml(modul: ModulAjar): string {
  const slidesData = [
    {
      title: "MI MAMBAUL ULUM SUMBERDUREN",
      subtitle: "MODUL AJAR DEEP LEARNING (3M)",
      desc: modul.tema,
      footer: "Slide 1 / 12 - Identitas Pembelajaran",
      theme: "bg-gradient-to-br from-emerald-900 to-emerald-950 text-white border-maroon"
    },
    {
      title: "IDENTITAS PEMBELAJARAN",
      subtitle: "Fase " + modul.fase + " | " + modul.kelas,
      desc: `
        <div style="text-align: left; max-width: 500px; margin: auto; font-size: 14pt;">
          <p><strong>Mata Pelajaran:</strong> ${modul.mapel}</p>
          <p><strong>Tema/Proyek:</strong> ${modul.tema}</p>
          <p><strong>Alokasi Waktu:</strong> ${modul.alokasiWaktu}</p>
          <p><strong>Lokasi:</strong> Sumberduren, Krucil</p>
        </div>
      `,
      footer: "Slide 2 / 12 - Profil Modul",
      theme: "bg-emerald-800 text-white"
    },
    {
      title: "CAPAIAN PEMBELAJARAN",
      subtitle: "Capaian Kompetensi Kurikulum Merdeka",
      desc: `<p style="font-style: italic; font-size: 14pt; line-height: 1.6; max-width: 700px; margin: auto;">"${modul.capaianPembelajaran}"</p>`,
      footer: "Slide 3 / 12 - Capaian Pembelajaran",
      theme: "bg-emerald-900 text-white"
    },
    {
      title: "TUJUAN PEMBELAJARAN",
      subtitle: "Target SMART (Specific, Measurable, Achievable, Relevant, Time-bound)",
      desc: `<p style="font-weight: bold; font-size: 16pt; color: #fef08a; max-width: 700px; margin: auto;">${modul.tujuanPembelajaran}</p>`,
      footer: "Slide 4 / 12 - Tujuan Pembelajaran",
      theme: "bg-gradient-to-br from-red-950 to-red-900 text-white"
    },
    {
      title: "TAHAP 1: MINDFUL",
      subtitle: "Focus, Hening Cipta & Niat Pembelajaran",
      desc: `
        <div style="text-align: left; max-width: 650px; margin: auto; font-size: 13pt;">
          <p style="font-weight: bold; color: #fef08a;">${modul.mindful.deskripsi}</p>
          <ul>
            ${modul.mindful.langkah.map(l => `<li style="margin-bottom: 8px;">${l}</li>`).join("")}
          </ul>
        </div>
      `,
      footer: "Slide 5 / 12 - Tahap Mindful",
      theme: "bg-emerald-800 text-white"
    },
    {
      title: "TAHAP 2: MEANINGFUL",
      subtitle: "Observasi Lapangan & Hubungan Agraris Realistis",
      desc: `
        <div style="text-align: left; max-width: 650px; margin: auto; font-size: 13pt;">
          <p style="font-weight: bold; color: #fef08a;">${modul.meaningful.deskripsi}</p>
          <ul>
            ${modul.meaningful.langkah.map(l => `<li style="margin-bottom: 8px;">${l}</li>`).join("")}
          </ul>
        </div>
      `,
      footer: "Slide 6 / 12 - Tahap Meaningful",
      theme: "bg-gradient-to-br from-emerald-900 to-red-950 text-white"
    },
    {
      title: "TAHAP 3: JOYFUL",
      subtitle: "Kegembiraan, Pameran & Apresiasi Syukur",
      desc: `
        <div style="text-align: left; max-width: 650px; margin: auto; font-size: 13pt;">
          <p style="font-weight: bold; color: #fef08a;">${modul.joyful.deskripsi}</p>
          <ul>
            ${modul.joyful.langkah.map(l => `<li style="margin-bottom: 8px;">${l}</li>`).join("")}
          </ul>
        </div>
      `,
      footer: "Slide 7 / 12 - Tahap Joyful",
      theme: "bg-red-950 text-white"
    },
    {
      title: "DIFERENSIASI INKLUSIF (ABK)",
      subtitle: "Pembelajaran Ramah Anak & Setara",
      desc: `<p style="font-size: 14pt; line-height: 1.6; max-width: 650px; margin: auto; background-color: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px;">${modul.diferensiasiABK}</p>`,
      footer: "Slide 8 / 12 - Diferensiasi ABK",
      theme: "bg-emerald-800 text-white"
    },
    {
      title: "SISTEM ASESMEN",
      subtitle: "Diagnostik, Formatif & Sumatif",
      desc: `
        <div style="text-align: left; max-width: 600px; margin: auto; font-size: 12pt; line-height: 1.5;">
          <p><strong>Diagnostik:</strong> ${modul.asesmenDiagnostik}</p>
          <p><strong>Formatif:</strong> ${modul.asesmenFormatif}</p>
          <p><strong>Sumatif:</strong> ${modul.asesmenSumatif}</p>
        </div>
      `,
      footer: "Slide 9 / 12 - Asesmen",
      theme: "bg-red-900 text-white"
    },
    {
      title: "RUBRIK EVALUASI 1-4",
      subtitle: "Indikator Capaian Kinerja Siswa",
      desc: `
        <table style="width: 100%; font-size: 10pt; border-collapse: collapse; margin-top: 10px; border: 1px solid #ffffff33;">
          <thead>
            <tr style="background-color: #7f1d1d; color: white;">
              <th style="padding: 6px; border: 1px solid #ffffff33;">Kriteria</th>
              <th style="padding: 6px; border: 1px solid #ffffff33;">Skor 1 (Perlu Bimbingan)</th>
              <th style="padding: 6px; border: 1px solid #ffffff33;">Skor 3 (Baik)</th>
              <th style="padding: 6px; border: 1px solid #ffffff33;">Skor 4 (Sangat Baik)</th>
            </tr>
          </thead>
          <tbody>
            ${modul.rubrik.map(r => `
              <tr>
                <td style="padding: 5px; border: 1px solid #ffffff33; font-weight: bold; font-size: 8pt; background: #065f46;">${r.kriteria.split(" (")[0]}</td>
                <td style="padding: 5px; border: 1px solid #ffffff33; font-size: 8.5pt;">${r.skor1.slice(0, 70)}...</td>
                <td style="padding: 5px; border: 1px solid #ffffff33; font-size: 8.5pt;">${r.skor3.slice(0, 70)}...</td>
                <td style="padding: 5px; border: 1px solid #ffffff33; font-size: 8.5pt; font-weight: bold; color: #fef08a;">${r.skor4.slice(0, 70)}...</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      `,
      footer: "Slide 10 / 12 - Rubrik Evaluasi",
      theme: "bg-emerald-950 text-white"
    },
    {
      title: "LKPD LAPANGAN KONTEKSTUAL",
      subtitle: "Lembar Kerja Siswa: " + modul.lkpd.judul,
      desc: `
        <div style="text-align: left; max-width: 650px; margin: auto; font-size: 12pt;">
          <p><strong>Tujuan:</strong> ${modul.lkpd.tujuan}</p>
          <p><strong>Langkah Utama:</strong></p>
          <ol style="margin-top: 5px; padding-left: 20px;">
            ${modul.lkpd.langkahKerja.slice(0, 3).map(l => `<li>${l}</li>`).join("")}
          </ol>
        </div>
      `,
      footer: "Slide 11 / 12 - LKPD Siswa",
      theme: "bg-emerald-900 text-white"
    },
    {
      title: "TERIMA KASIH",
      subtitle: "MI MAMBAUL ULUM SUMBERDUREN",
      desc: `
        <div style="text-align: center; max-width: 600px; margin: auto; font-size: 14pt;">
          <p style="font-weight: bold; color: #fef08a; font-size: 18pt;">Ustadz/Ustadzah Siap Mengajar!</p>
          <p style="margin-top: 15px;">"Mendidik dengan Hati, Berpijak pada Tradisi Agraris, Menggapai Kemuliaan Akhlak."</p>
          <p style="font-size: 11pt; color: #cbd5e1; margin-top: 20px;">Sumberduren, Krucil, Probolinggo, Jawa Timur</p>
        </div>
      `,
      footer: "Slide 12 / 12 - Penutup",
      theme: "bg-gradient-to-br from-red-950 via-emerald-950 to-emerald-900 text-white"
    }
  ];

  // Map slide list into DOM elements
  const slidesHtml = slidesData.map((slide, idx) => `
    <div class="slide ${idx === 0 ? "active" : ""} ${slide.theme} flex flex-col justify-between p-8 md:p-12 h-full absolute inset-0 transition-opacity duration-300 overflow-y-auto" id="slide-${idx}">
      <div class="w-full text-center border-b border-white/20 pb-4">
        <h3 class="text-xs uppercase tracking-widest text-red-300 font-bold">MI Mambaul Ulum Sumberduren</h3>
        <h1 class="text-2xl md:text-3xl font-extrabold tracking-tight mt-1 uppercase">${slide.title}</h1>
        <h2 class="text-sm md:text-base italic text-emerald-200 mt-1">${slide.subtitle}</h2>
      </div>
      
      <div class="my-auto py-6 w-full max-w-4xl mx-auto">
        ${slide.desc}
      </div>
      
      <div class="w-full flex justify-between items-center text-xs text-white/60 border-t border-white/10 pt-4">
        <div>${slide.footer}</div>
        <div>Krucil, Probolinggo</div>
      </div>
    </div>
  `).join("");

  return `
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Slide Presentasi: ${modul.mapel} - MI Mambaul Ulum</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    body {
      background-color: #111;
      overflow: hidden;
      font-family: system-ui, -apple-system, sans-serif;
    }
    .slide {
      opacity: 0;
      pointer-events: none;
      z-index: 10;
    }
    .slide.active {
      opacity: 1;
      pointer-events: auto;
      z-index: 20;
    }
    .border-maroon {
      border-color: #7f1d1d;
    }
  </style>
</head>
<body class="h-screen w-screen flex flex-col justify-between text-white">

  <!-- Main Presentation Container -->
  <div class="flex-grow relative h-0 w-full max-w-5xl mx-auto mt-4 rounded-xl shadow-2xl overflow-hidden bg-zinc-950 border border-zinc-800">
    ${slidesHtml}
  </div>

  <!-- Bottom Navigation Panel -->
  <div class="bg-zinc-900 border-t border-zinc-800 p-4 w-full">
    <div class="max-w-5xl mx-auto flex justify-between items-center">
      <button onclick="prevSlide()" class="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-800 rounded-lg text-sm font-semibold transition-colors">
        &larr; Slide Sebelumnya
      </button>
      
      <span class="text-sm font-mono text-zinc-400" id="slide-indicator">
        Slide 1 dari 12
      </span>
      
      <button onclick="nextSlide()" class="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 active:bg-emerald-800 rounded-lg text-sm font-semibold transition-colors">
        Slide Selanjutnya &rarr;
      </button>
    </div>
  </div>

  <script>
    let currentSlideIndex = 0;
    const totalSlides = 12;

    function updateSlides() {
      // Hide all slides
      for (let i = 0; i < totalSlides; i++) {
        document.getElementById('slide-' + i).classList.remove('active');
      }
      // Show active slide
      document.getElementById('slide-' + currentSlideIndex).classList.add('active');
      
      // Update text indicator
      document.getElementById('slide-indicator').innerText = 'Slide ' + (currentSlideIndex + 1) + ' dari ' + totalSlides;
    }

    function nextSlide() {
      if (currentSlideIndex < totalSlides - 1) {
        currentSlideIndex++;
        updateSlides();
      } else {
        alert("Ini adalah slide terakhir. Terima kasih!");
      }
    }

    function prevSlide() {
      if (currentSlideIndex > 0) {
        currentSlideIndex--;
        updateSlides();
      }
    }

    // Keyboard support
    document.addEventListener('keydown', function(event) {
      if (event.key === 'ArrowRight' || event.key === 'Space') {
        nextSlide();
      } else if (event.key === 'ArrowLeft') {
        prevSlide();
      }
    });
  </script>
</body>
</html>
  `;
}

// Trigger PPTX HTML Download
export function triggerPptxDownload(modul: ModulAjar) {
  const content = generatePptxHtml(modul);
  const blob = new Blob([content], {
    type: "text/html",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  
  // Format file name according to user requirement
  const mapelSafe = modul.mapel.replace(/[^a-zA-Z0-9]/g, "");
  const filename = `Presentasi_${mapelSafe}_Fase${modul.fase}_MIMambaulUlum.html`;
  a.download = filename;
  
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Copies ModulAjar text to clipboard
export async function copyModulToClipboard(modul: ModulAjar): Promise<boolean> {
  try {
    const text = `
=========================================
MODUL AJAR DEEP LEARNING (3M)
MI MAMBAUL ULUM SUMBERDUREN
=========================================
Mata Pelajaran : ${modul.mapel}
Fase / Kelas   : Fase ${modul.fase} / ${modul.kelas}
Tema / Proyek  : ${modul.tema}
Alokasi Waktu  : ${modul.alokasiWaktu}
Alamat         : Sumberduren, Krucil, Probolinggo

-----------------------------------------
I. CAPAIAN & TUJUAN PEMBELAJARAN
-----------------------------------------
Capaian Pembelajaran (CP):
"${modul.capaianPembelajaran}"

Tujuan Pembelajaran (TP SMART):
${modul.tujuanPembelajaran}

-----------------------------------------
II. LANGKAH PEMBELAJARAN DEEP LEARNING 3M
-----------------------------------------
1. MINDFUL (Kesadaran Penuh):
   Deskripsi: ${modul.mindful.deskripsi}
   Langkah-langkah:
${modul.mindful.langkah.map((l, i) => `   ${i+1}. ${l}`).join("\n")}

2. MEANINGFUL (Kebermaknaan):
   Deskripsi: ${modul.meaningful.deskripsi}
   Langkah-langkah:
${modul.meaningful.langkah.map((l, i) => `   ${i+1}. ${l}`).join("\n")}

3. JOYFUL (Kegembiraan):
   Deskripsi: ${modul.joyful.deskripsi}
   Langkah-langkah:
${modul.joyful.langkah.map((l, i) => `   ${i+1}. ${l}`).join("\n")}

-----------------------------------------
III. DESAIN DIFERENSIASI INKLUSIF (ABK)
-----------------------------------------
${modul.diferensiasiABK}

-----------------------------------------
IV. RENCANA ASESMEN & EVALUASI
-----------------------------------------
- Asesmen Diagnostik : ${modul.asesmenDiagnostik}
- Asesmen Formatif   : ${modul.asesmenFormatif}
- Asesmen Sumatif    : ${modul.asesmenSumatif}

RUBRIK PENILAIAN (Skor 1 - 4):
${modul.rubrik.map((r, idx) => `
Kriteria ${idx+1}: ${r.kriteria}
* Skor 1 (Perlu Bimbingan): ${r.skor1}
* Skor 2 (Cukup): ${r.skor2}
* Skor 3 (Baik): ${r.skor3}
* Skor 4 (Sangat Baik): ${r.skor4}`).join("\n")}

-----------------------------------------
V. LAMPIRAN PEMBELAJARAN
-----------------------------------------
A. LEMBAR KERJA PESERTA DIDIK (LKPD)
Judul: ${modul.lkpd.judul}
Tujuan: ${modul.lkpd.tujuan}
Alat dan Bahan:
${modul.lkpd.alatBahan.map(i => `* ${i}`).join("\n")}

Langkah Kerja Lapangan:
${modul.lkpd.langkahKerja.map((l, i) => `${i+1}. ${l}`).join("\n")}

Pertanyaan Diskusi Kelompok:
${modul.lkpd.pertanyaanDiskusi.map((q, i) => `${i+1}. ${q}`).join("\n")}

B. BAHAN BACAAN PENDIDIK & PESERTA DIDIK:
${modul.bahanBacaan}

=========================================
MI Mambaul Ulum Sumberduren, Krucil, Probolinggo, Jawa Timur
Dibuat untuk mendukung pembelajaran kontekstual lingkungan pedesaan, agraris, dan budaya Madura-Jawa.
=========================================
    `;
    
    await navigator.clipboard.writeText(text.trim());
    return true;
  } catch (err) {
    console.error("Gagal menyalin teks: ", err);
    return false;
  }
}
