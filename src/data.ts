/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ModulAjar, FaseKey, MapelKey, FaseInfo, MapelInfo, ThemeSuggestion, RubrikItem } from "./types";

export const FASE_LIST: FaseInfo[] = [
  { key: "A", label: "Fase A (Kelas 1-2)", kelas: "Kelas 1 & 2" },
  { key: "B", label: "Fase B (Kelas 3-4)", kelas: "Kelas 3 & 4" },
  { key: "C", label: "Fase C (Kelas 5-6)", kelas: "Kelas 5 & 6" },
];

export const MAPEL_LIST: MapelInfo[] = [
  { key: "PAI", label: "PAI & BP" },
  { key: "PPKN", label: "PPKn" },
  { key: "IND", label: "Bahasa Indonesia" },
  { key: "MAT", label: "Matematika" },
  { key: "IPAS", label: "IPAS" },
  { key: "PJOK", label: "PJOK" },
  { key: "SENI", label: "Seni" },
  { key: "ENG", label: "Bahasa Inggris" },
];

export const SUGGESTED_THEMES: ThemeSuggestion[] = [
  {
    id: "tebu",
    title: "Siklus Kehidupan Sawah Tebu Sumberduren",
    description: "Mempelajari ekosistem, perhitungan panen, bahasa, dan nilai gotong royong petani tebu.",
    context: "sawah tebu Desa Sumberduren, Krucil"
  },
  {
    id: "sungai",
    title: "Keberkahan Air Sungai Krucil",
    description: "Mengeksplorasi debit air, kelestarian lingkungan, kesehatan, dan rasa syukur kepada Allah SWT.",
    context: "sungai setempat di Krucil dekat madrasah"
  },
  {
    id: "budaya",
    title: "Harmoni Budaya Madura-Jawa di Lereng Argopuro",
    description: "Nilai persatuan, kerajinan seni lokal, dan kolaborasi masyarakat agraris Krucil.",
    context: "lingkungan sosial warga Sumberduren keturunan Madura-Jawa"
  },
  {
    id: "pasar",
    title: "Ekonomi Kreatif di Pasar Tradisional Krucil",
    description: "Belajar transaksi jual beli, interaksi sosial, pengukuran berat hasil bumi, dan kosakata bahasa Inggris.",
    context: "Pasar Tradisional Kecamatan Krucil, Probolinggo"
  },
  {
    id: "madrasah",
    title: "Sejarah dan Gotong Royong Masjid MI Mambaul Ulum",
    description: "Nilai keagamaan, arsitektur masjid, aturan sekolah, dan kolaborasi ustadz-wali murid.",
    context: "masjid MI Mambaul Ulum Sumberduren"
  }
];

// Helper to capitalizes the first letter
function capitalize(text: string): string {
  if (!text) return "";
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Custom procedural generation engine
export function generateSingleModul(
  faseKey: FaseKey,
  mapelKey: MapelKey,
  rawTema: string,
  alokasiMenit: number = 105
): ModulAjar {
  const faseObj = FASE_LIST.find((f) => f.key === faseKey)!;
  const mapelObj = MAPEL_LIST.find((m) => m.key === mapelKey)!;
  
  const tema = rawTema.trim() || "Kelestarian Alam Lingkungan Sumberduren";
  const id = `${faseKey}_${mapelKey}_${tema.toLowerCase().replace(/[^a-z0-9]/g, "_")}`;
  
  // Custom CP & TP based on Mapel and Fase
  let cp = "";
  let tp = "";
  let mindfulLangkah: string[] = [];
  let meaningfulLangkah: string[] = [];
  let joyfulLangkah: string[] = [];
  let diferensiasiABK = "";
  let lkpdJudul = "";
  let lkpdTujuan = "";
  let lkpdAlatBahan: string[] = [];
  let lkpdLangkahKerja: string[] = [];
  let lkpdPertanyaanDiskusi: string[] = [];
  let readingText = "";
  
  // Base details based on Subject and Level
  switch (mapelKey) {
    case "PAI":
      if (faseKey === "A") {
        cp = "Peserta didik mampu mengenal rukun Islam, menghafal surah pendek, serta menunjukkan akhlak mulia kepada sesama makhluk ciptaan Allah SWT di lingkungan sekitar.";
        tp = "Melalui pengamatan ciptaan Allah SWT di sekitar Sumberduren, peserta didik dapat mengidentifikasi 3 tanda kebesaran-Nya dan membiasakan ucapan thoyyibah dalam kehidupan sehari-hari dengan benar.";
        mindfulLangkah = [
          "Ustadz mengajak peserta didik duduk dengan posisi tegap di dalam masjid MI Mambaul Ulum Sumberduren.",
          "Peserta didik melafalkan Basmalah secara khusyuk lalu memejamkan mata selama 1 menit, mendengarkan desau angin dari bukit Krucil dan gemericik air sungai.",
          "Menuliskan atau menggambar 1 ucapan syukur atas kesehatan jasmani hari ini pada kertas doa kecil."
        ];
        meaningfulLangkah = [
          "Ustadz memandu peserta didik keluar halaman madrasah untuk melihat tanaman tebu yang menjulang tinggi di lereng bukit desa Sumberduren.",
          "Peserta didik berdiskusi bahwa tanaman tebu tumbuh manis berkat air dan tanah yang Allah ciptakan secara seimbang.",
          "Menghubungkan rasa manis tebu dengan sifat Ar-Rahman (Maha Pengasih) Allah SWT yang memberi kenikmatan bagi warga Krucil."
        ];
        joyfulLangkah = [
          "Melakukan permainan 'Tepuk Syukur Islami' berpasangan di bawah rindang pohon bambu madrasah.",
          "Menempelkan kertas doa kecil pada 'Pohon Rasa Syukur' di mading kelas MI Mambaul Ulum.",
          "Menyanyikan lagu anak islami tentang keindahan alam desa Sumberduren dengan ceria."
        ];
        diferensiasiABK = "Bagi peserta didik lamban belajar (slow learner), dibantu dengan kartu gambar (flashcards) bertuliskan lafal Alhamdulillah dan gambar tanaman tebu. Bagi tunawicara, didorong menggunakan bahasa isyarat syukurnya.";
        lkpdJudul = "LKPD Ciptaan Allah di Sekitar MI Mambaul Ulum";
        lkpdTujuan = "Mengidentifikasi kebaikan Allah SWT melalui ciptaan-Nya di lingkungan agraris Sumberduren.";
        lkpdAlatBahan = ["Pensil warna/krayon", "Lembar kerja bergambar", "Kertas doa"];
        lkpdLangkahKerja = [
          "Jalan santai bersama ustadz di sekitar masjid MI Mambaul Ulum Sumberduren.",
          "Amati 3 hal ciptaan Allah (pohon tebu, sungai Krucil, hewan ternak).",
          "Warnai gambar tanaman tebu pada lembar kerja dan tulislah kata 'Alhamdulillah'."
        ];
        lkpdPertanyaanDiskusi = [
          "Siapa yang menumbuhkan tebu sehingga bisa manis rasanya?",
          "Bagaimana cara kita merawat sungai Krucil sebagai bukti syukur kepada Allah SWT?"
        ];
      } else if (faseKey === "B") {
        cp = "Peserta didik memahami rukun iman, keteladanan para nabi, serta ketentuan bersuci (thaharah) dan mempraktikkannya dengan benar.";
        tp = "Peserta didik dapat menganalisis tata cara bersuci (wudhu) menggunakan air sungai Krucil yang mengalir bersih sesuai syarat syar'i serta mempraktikkannya di tempat wudhu MI Mambaul Ulum Sumberduren.";
        mindfulLangkah = [
          "Mengawali pembelajaran dengan melafalkan doa belajar bersama ustadz dipimpin ketua kelas di kelas 3 MI Mambaul Ulum.",
          "Guru memandu peserta didik melakukan latihan bernapas dalam (mindful breathing) untuk menenangkan pikiran, merasakan kesejukan udara pagi Krucil.",
          "Menuliskan niat tulus belajar bersuci karena Allah SWT di buku catatan masing-masing."
        ];
        meaningfulLangkah = [
          "Ustadz membawa seember air yang diambil langsung dari sungai Krucil yang melintasi desa Sumberduren sebagai media pengamatan.",
          "Peserta didik berdiskusi tentang sifat-sifat air suci mensucikan (thohir muthohhir) yang melimpah di lereng pegunungan Krucil.",
          "Menganalisis pentingnya menjaga air sungai agar terbebas dari pencemaran sampah/limbah tebu agar tetap sah digunakan bersuci oleh jamaah masjid MI Mambaul Ulum."
        ];
        joyfulLangkah = [
          "Simulasi wudhu di keran air masjid madrasah secara tertib dengan pengawasan ustadz.",
          "Game kuis interaktif 'Benar atau Salah' mengenai pembatal-pembatal wudhu dengan tepuk tangan berirama.",
          "Doa sesudah wudhu bersama sambil menikmati udara segar teras MI Mambaul Ulum."
        ];
        diferensiasiABK = "Peserta didik hiperaktif (ADHD) ditunjuk sebagai asisten penakar air bersih untuk membantu fokus motoriknya. Peserta didik disleksia diberikan panduan visual urutan wudhu yang ditempel di dinding tempat wudhu.";
        lkpdJudul = "LKPD Thaharah Berbasis Air Bersih Sungai Krucil";
        lkpdTujuan = "Menganalisis kelayakan air bersih untuk berwudhu dan mendemonstrasikan gerakan wudhu secara runtut.";
        lkpdAlatBahan = ["Sampel air sungai Krucil", "Gelas bening", "Tabel check-list gerakan wudhu"];
        lkpdLangkahKerja = [
          "Amati kejernihan, bau, dan rasa dari sampel air sungai Krucil yang ditaruh di gelas.",
          "Tentukan apakah air tersebut termasuk air mutlak (suci mensucikan) berdasarkan diskusi kelas.",
          "Lakukan praktik wudhu 1-per-1 secara bergantian di masjid MI Mambaul Ulum."
        ];
        lkpdPertanyaanDiskusi = [
          "Mengapa air sungai yang kotor karena pembuangan sampah tidak boleh digunakan untuk berwudhu?",
          "Tuliskan urutan rukun wudhu yang telah kamu praktikkan hari ini!"
        ];
      } else {
        cp = "Peserta didik mampu menganalisis nilai-nilai keragaman sosial, toleransi beragama, dan akhlak sosial dalam menyikapi kemajemukan bangsa.";
        tp = "Melalui analisis kasus keragaman budaya Madura-Jawa di lereng Argopuro, peserta didik dapat menerapkan akhlak sosial bertoleransi dalam persaudaraan sesama muslim (ukhuwah Islamiyah) di desa Sumberduren.";
        mindfulLangkah = [
          "Ustadz mengajak membaca Asmaul Husna bersama secara syahdu di masjid madrasah.",
          "Mengheningkan cipta sejenak untuk mendoakan keselamatan warga desa Sumberduren, Krucil yang sedang bertani di sawah tebu.",
          "Setiap murid menuliskan satu komitmen kebaikan (akhlakul karimah) kepada tetangga yang berbeda suku di sekitarnya."
        ];
        meaningfulLangkah = [
          "Menganalisis asimilasi budaya agraris suku Madura dan Jawa di lereng Pegunungan Argopuro Krucil yang hidup rukun berdampingan.",
          "Mendiskusikan dalil Al-Qur'an (Surah Al-Hujurat ayat 13) tentang Allah menciptakan manusia berbangsa-bangsa dan bersuku-suku untuk saling mengenal (ta'aruf).",
          "Wawancara simulatif dengan ustadz mengenai sejarah gotong royong warga Madura dan Jawa saat mendirikan bangunan masjid MI Mambaul Ulum Sumberduren."
        ];
        joyfulLangkah = [
          "Membuat poster kaligrafi bertema perdamaian dan toleransi menggunakan pewarna alami daun jati atau ampas tebu Sumberduren.",
          "Presentasi hasil poster di aula MI Mambaul Ulum di hadapan ustadz/ustadzah pendamping.",
          "Melakukan 'Tepuk Kerukunan Madura-Jawa' yang menggabungkan ekspresi budaya agraris lokal."
        ];
        diferensiasiABK = "Anak dengan hambatan autisme diberikan ruang yang tenang untuk mewarnai kaligrafi dengan bimbingan khusus guru bayang (shadow teacher) agar tidak terganggu hiruk pikuk pameran.";
        lkpdJudul = "LKPD Keragaman Budaya Madura-Jawa Desa Sumberduren";
        lkpdTujuan = "Menemukan nilai-nilai toleransi dan akhlak mulia dalam keberagaman suku agraris di Krucil.";
        lkpdAlatBahan = ["Kertas gambar", "Pewarna/Spidol", "Panduan wawancara ustadz"];
        lkpdLangkahKerja = [
          "Tanyakan kepada ustadz cerita sejarah kerja sama warga desa Sumberduren dalam merawat madrasah.",
          "Tuliskan 3 sikap toleransi suku Madura dan suku Jawa yang sering kamu saksikan di pasar Krucil.",
          "Buat sketsa sederhana yang menggambarkan jabat tangan persaudaraan antarsuku."
        ];
        lkpdPertanyaanDiskusi = [
          "Bagaimana sikap kita apabila ada teman yang berbicara menggunakan bahasa Madura sedangkan kita terbiasa bahasa Jawa?",
          "Apa manfaat gotong royong ukhuwah Islamiyah bagi kemajuan MI Mambaul Ulum?"
        ];
      }
      break;

    case "PPKN":
      if (faseKey === "A") {
        cp = "Peserta didik mampu menyebutkan identitas diri dan aturan-aturan di sekolah/madrasah serta mematuhinya secara konsisten.";
        tp = "Peserta didik dapat mengidentifikasi aturan berpakaian, waktu masuk, dan sopan santun kepada ustadz di MI Mambaul Ulum Sumberduren serta menerapkannya dengan penuh tanggung jawab.";
        mindfulLangkah = [
          "Peserta didik duduk rapi, melipat tangan di meja kayu kelas 1 MI Mambaul Ulum.",
          "Ustadz memandu teknik pernapasan 'Balon Warna-Warni', menarik udara bersih lereng Krucil dan menghembuskannya perlahan untuk mengasah ketenangan.",
          "Menatap papan tulis dan berjanji dalam hati untuk mendengarkan ustadz dengan hormat."
        ];
        meaningfulLangkah = [
          "Melihat foto/gambar aktivitas murid-murid di gerbang MI Mambaul Ulum Sumberduren saat pagi hari pukul 06.45 WIB.",
          "Berdiskusi tentang mengapa kita harus melepas sandal dengan rapi di teras kelas sebelum masuk belajar.",
          "Menganalisis dampak jika kita terlambat datang: mengganggu teman-teman yang sedang berdoa bersama ustadz."
        ];
        joyfulLangkah = [
          "Simulasi baris-berbaris masuk kelas dengan tertib sambil menyanyikan yel-yel MI Mambaul Ulum Sumberduren.",
          "Game estafet kerapian seragam kelas dengan tertib bersama teman sebangku.",
          "Tepuk tangan penghargaan (Apresiasi Jempol) untuk seluruh peserta didik."
        ];
        diferensiasiABK = "Peserta didik dengan hambatan motorik diberikan latihan merapikan sandal di rak yang lebih rendah dan ramah jangkauan agar melatih kemandiriannya.";
        lkpdJudul = "LKPD Aturan Sekolahku MI Mambaul Ulum";
        lkpdTujuan = "Membedakan perilaku mematuhi aturan dan melanggar aturan di lingkungan madrasah.";
        lkpdAlatBahan = ["Gambar-gambar kegiatan", "Gunting & Lem"];
        lkpdLangkahKerja = [
          "Amati gambar anak merapikan sandal dan gambar anak membuang sampah sembarangan di halaman MI Mambaul Ulum.",
          "Gunting gambar tersebut dan tempelkan ke kolom 'Patuhi Aturan' atau 'Melanggar Aturan' secara tepat.",
          "Tunjukkan hasil kerjamu kepada ustadz untuk diberi bintang prestasi."
        ];
        lkpdPertanyaanDiskusi = [
          "Mengapa kita harus menyalami ustadz dan ustadzah saat bertemu di gerbang MI Mambaul Ulum Sumberduren?",
          "Tuliskan satu aturan di kelasmu yang paling kamu sukai!"
        ];
      } else if (faseKey === "B") {
        cp = "Peserta didik mampu mengidentifikasi hak dan kewajiban sebagai anggota keluarga dan sebagai warga sekolah.";
        tp = "Peserta didik dapat merincikan hak mendapatkan lingkungan belajar yang bersih dan kewajiban merawat fasilitas madrasah di MI Mambaul Ulum Sumberduren secara kolaboratif.";
        mindfulLangkah = [
          "Membaca doa pembuka majelis bersama-sama di kelas 4 MI Mambaul Ulum Sumberduren.",
          "Hening sejenak selama 1 menit untuk merasakan kenyamanan ruang kelas, mensyukuri atap kelas yang teduh dari terik matahari lereng Krucil.",
          "Menyatakan komitmen lisan: 'Hari ini saya akan merawat kelasku agar selalu bersih.'"
        ];
        meaningfulLangkah = [
          "Guru memandu murid berjalan mengitari area madrasah, termasuk masjid sekolah, halaman, dan parit kecil di tepi sawah tebu dekat sekolah.",
          "Mendiskusikan perbedaan antara 'Hak mendapatkan ruang kelas yang bersih' dengan 'Kewajiban menyapu lantai dan membuang sampah di tempatnya'.",
          "Menganalisis bagaimana kebersihan MI Mambaul Ulum mencerminkan iman kita sebagaimana hadits Nabi SAW tentang kebersihan."
        ];
        joyfulLangkah = [
          "Gerakan 'Operasi Semut' berdurasi 5 menit memungut daun kering dan bungkus jajanan di halaman madrasah dengan riang gembira.",
          "Pembagian regu piket kelas baru menggunakan undian roda berputar warna hijau maroon khas MI.",
          "Saling bertukar salam persahabatan antaranggota kelompok piket."
        ];
        diferensiasiABK = "Anak lamban belajar didampingi oleh tutor sebaya (peer tutor) dari kelompok piketnya agar lebih memahami teknik menyapu yang teratur.";
        lkpdJudul = "LKPD Hak dan Kewajibanku di MI Mambaul Ulum";
        lkpdTujuan = "Mengklasifikasikan tindakan hak dan kewajiban di lingkungan kelas dan madrasah.";
        lkpdAlatBahan = ["Lembar Isian", "Alat tulis"];
        lkpdLangkahKerja = [
          "Duduk berkelompok dengan teman piket kelasmu.",
          "Diskusikan 3 contoh hak siswa di MI Mambaul Ulum Sumberduren dan 3 contoh kewajibannya.",
          "Tuliskan hasil diskusi pada lembar tabel yang disediakan ustadz."
        ];
        lkpdPertanyaanDiskusi = [
          "Apakah adil jika kita menuntut hak belajar dengan tenang tetapi kita sendiri berisik saat ustadz menjelaskan?",
          "Tuliskan kewajibanmu dalam merawat kebersihan masjid MI Mambaul Ulum Sumberduren!"
        ];
      } else {
        cp = "Peserta didik mampu menyajikan hasil analisis pelaksanaan nilai-nilai Pancasila dalam kehidupan sehari-hari dan menghargai keragaman adat istiadat.";
        tp = "Peserta didik dapat mendesain proposal kegiatan gotong royong berbasis musyawarah mufakat (syura) untuk merawat saluran air irigasi sawah tebu di desa Sumberduren, Krucil sesuai sila ke-4 dan ke-5 Pancasila.";
        mindfulLangkah = [
          "Menyanyikan lagu nasional 'Garuda Pancasila' secara khusyuk dipimpin ustadzah di depan kelas.",
          "Melakukan teknik visualisasi: memejamkan mata dan membayangkan kerja bakti warga Sumberduren yang rukun memanen tebu bersama-sama.",
          "Menuliskan nilai luhur Pancasila yang ingin dipraktikkan hari ini di jurnal pribadi peserta didik."
        ];
        meaningfulLangkah = [
          "Menganalisis prinsip musyawarah mufakat di desa Sumberduren yang dipimpin oleh kepala desa dan ustadz sepuh setempat.",
          "Membahas kaitan antara sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan) dengan pembagian air irigasi sawah tebu Krucil yang adil (Sila ke-5).",
          "Menganalisis dampak apabila pengambilan keputusan tidak didasari musyawarah (terjadi konflik perebutan air sawah)."
        ];
        joyfulLangkah = [
          "Simulasi rapat desa (musyawarah) di dalam kelas MI Mambaul Ulum menentukan pembagian tugas membersihkan saluran air sungai setempat.",
          "Permainan peran (role play) menjadi tokoh masyarakat Krucil, petani tebu, dan guru MI.",
          "Mendapatkan apresiasi piagam kertas 'Duta Pancasila MI Mambaul Ulum' dari ustadzah."
        ];
        diferensiasiABK = "Bagi peserta didik tunarungu, guru menyediakan naskah peran tertulis (skrip dialog) yang jelas agar ia dapat berpartisipasi aktif dalam jalannya simulasi rapat desa.";
        lkpdJudul = "LKPD Musyawarah Irigasi Sawah Tebu Sumberduren";
        lkpdTujuan = "Menerapkan nilai-nilai musyawarah mufakat Pancasila dalam menyelesaikan masalah pembagian air sawah.";
        lkpdAlatBahan = ["Skenario peran", "Lembar catatan keputusan"];
        lkpdLangkahKerja = [
          "Bentuk kelompok belajar yang berisi 5 murid sebagai perwakilan warga Sumberduren, Krucil.",
          "Bacalah permasalahan tentang perebutan aliran air sungai Krucil untuk sawah tebu masing-masing warga.",
          "Lakukan musyawarah secara tertib untuk menentukan jadwal giliran aliran air yang adil bagi semua petani."
        ];
        lkpdPertanyaanDiskusi = [
          "Sebutkan nilai Pancasila yang tercermin saat kelompokmu mau mendengarkan usulan dari anggota lain!",
          "Mengapa keputusan musyawarah harus kita laksanakan dengan penuh tanggung jawab dan ikhlas?"
        ];
      }
      break;

    case "IND":
      if (faseKey === "A") {
        cp = "Peserta didik mampu bersikap menjadi pembaca dan pemirsa yang baik, memahami informasi dari bacaan sederhana dengan bantuan visual.";
        tp = "Melalui cerita bergambar 'Petualangan Ahmad di Sawah Tebu Sumberduren', peserta didik dapat menyebutkan nama tokoh, tempat, dan alur cerita sederhana dalam bahasa Indonesia secara lisan.";
        mindfulLangkah = [
          "Ustadz mengajak anak-anak merilekskan jari jemari dengan gerakan senam jemari ceria.",
          "Fokus mata pada ustadz selama 30 detik tanpa berbicara, menarik napas sejuk pegunungan Krucil.",
          "Membuka buku cerita bergambar dengan perasaan gembira dan penuh rasa ingin tahu."
        ];
        meaningfulLangkah = [
          "Ustadz membacakan nyaring kisah Ahmad yang bersekolah di MI Mambaul Ulum Sumberduren dan membantu ayahnya mengumpulkan daun tebu kering.",
          "Peserta didik mengamati ekspresi tokoh Ahmad dalam gambar yang rajin belajar dan berbakti pada orang tua.",
          "Mendiskusikan kosakata baru agraris seperti: tebu, sawah, ustadz, parang, madrasah."
        ];
        joyfulLangkah = [
          "Mengeja kosakata baru menggunakan kartu suku kata berwarna cerah secara bergantian di depan kelas.",
          "Game menebak suara angin Krucil dan suara gemerasak daun tebu yang digoyang angin.",
          "Menyanyikan lagu mengeja huruf dengan tepuk syukur gembira."
        ];
        diferensiasiABK = "Anak dengan hambatan disleksia diberikan kartu suku kata dengan kontras warna tinggi (hijau-putih) dan ukuran huruf besar (minimal 72 pt) agar memudahkan pemrosesan visualnya.";
        lkpdJudul = "LKPD Membaca Cerita Sawah Tebu Sumberduren";
        lkpdTujuan = "Menemukan informasi penting dari cerita fiksi sederhana tentang lingkungan agraris.";
        lkpdAlatBahan = ["Buku cerita Ahmad", "Lembar pertanyaan pilihan gambar"];
        lkpdLangkahKerja = [
          "Dengarkan pembacaan cerita oleh ustadz dengan saksama.",
          "Hubungkan garis gambar tokoh 'Ahmad' dengan gambar 'Sandal MI Mambaul Ulum' miliknya.",
          "Lingkari huruf awal dari kata T-E-B-U pada lembar kerja."
        ];
        lkpdPertanyaanDiskusi = [
          "Di mana Ahmad tinggal dan sekolah menurut cerita tadi?",
          "Sebutkan 3 benda yang Ahmad lihat di sawah tebu dekat rumahnya!"
        ];
      } else if (faseKey === "B") {
        cp = "Peserta didik mampu menuliskan teks laporan hasil observasi atau wawancara sederhana dengan struktur bahasa yang baik.";
        tp = "Peserta didik dapat merancang draf pertanyaan dan melaksanakan wawancara singkat terstruktur dengan petani tebu di sekitar Sumberduren, Krucil dalam bahasa Indonesia yang santun.";
        mindfulLangkah = [
          "Mengheningkan cipta dipandu ustadz diiringi niat ikhlas belajar mencari ilmu di MI Mambaul Ulum Sumberduren.",
          "Melakukan teknik STOP (Stop, Take a breath, Observe, Proceed) untuk mengumpulkan fokus murid.",
          "Menuliskan satu pertanyaan wawancara yang paling membuat penasaran tentang menanam tebu."
        ];
        meaningfulLangkah = [
          "Ustadz menghadirkan salah satu wali murid yang berprofesi sebagai petani tebu desa Sumberduren ke ruang kelas 4 MI Mambaul Ulum.",
          "Mendiskusikan kata tanya adiksimba (Apa, Di mana, Kapan, Siapa, Mengapa, Bagaimana) dalam konteks pertanian tebu.",
          "Menganalisis etika berbahasa yang santun (memakai bahasa Indonesia yang sopan atau menyapa dengan sebutan Pak Tani / Ustadz) saat bertanya."
        ];
        joyfulLangkah = [
          "Praktik wawancara langsung berkelompok dengan petani tamu di halaman madrasah yang asri.",
          "Simulasi presentasi 'Reporter Cilik MI Mambaul Ulum' di depan ustadz/ustadzah menggunakan mic mainan dari bambu.",
          "Sorak tepuk tangan penghargaan dari rekan sekelas."
        ];
        diferensiasiABK = "Anak lamban belajar dipasangkan dengan teman yang terampil menulis agar ia bisa berfokus pada peran bertanya tanpa merasa terbebani mencatat seluruh jawaban petani.";
        lkpdJudul = "LKPD Reporter Cilik Wawancara Petani Tebu Sumberduren";
        lkpdTujuan = "Menyusun draf wawancara dan menuliskan ringkasan informasi dari narasumber agraris lokal.";
        lkpdAlatBahan = ["Draf pertanyaan tanya", "Alat tulis", "Kertas wawancara"];
        lkpdLangkahKerja = [
          "Buatlah kelompok yang terdiri dari 3 siswa.",
          "Tuliskan 3 pertanyaan memakai kata 'Bagaimana' dan 'Berapa' tentang proses menanam tebu di Sumberduren.",
          "Lakukan wawancara dengan petani tamu, catat jawaban pokoknya dengan rapi."
        ];
        lkpdPertanyaanDiskusi = [
          "Mengapa kita harus menyapa narasumber terlebih dahulu sebelum mengajukan pertanyaan wawancara?",
          "Tuliskan kesimpulan pendek (3 kalimat) tentang pekerjaan petani tebu di Sumberduren, Krucil!"
        ];
      } else {
        cp = "Peserta didik mampu menuliskan teks pidato persuasif dengan bahasa yang runtut dan argumentasi yang logis tentang isu lingkungan sekitar.";
        tp = "Peserta didik dapat menyusun dan menyajikan pidato persuasif bertema 'Pelestarian Aliran Air Sungai Krucil untuk Kehidupan Petani Sumberduren' dalam bahasa Indonesia yang fasih dan penuh percaya diri.";
        mindfulLangkah = [
          "Ustadzah meminta siswa berdiri tenang, memejamkan mata, dan meresapi suara air mengalir di parit tepi MI Mambaul Ulum.",
          "Melafalkan hamdalah atas nikmat air melimpah di wilayah pegunungan Krucil, Probolinggo.",
          "Menarik napas sedalam-dalamnya dan mengembuskan dengan tekad berani tampil berbicara di depan umum."
        ];
        meaningfulLangkah = [
          "Menganalisis struktur pidato persuasif (pembuka salam islami, isi argumentasi, kesimpulan ajakan, dan penutup).",
          "Mendiskusikan data pencemaran sungai Krucil akibat tumpukan sampah plastik yang mengganggu aliran air sawah tebu Sumberduren.",
          "Membahas pemilihan kosakata emotif (ayo, mari, wajib, demi masa depan MI Mambaul Ulum) untuk mengajak khalayak peduli lingkungan."
        ];
        joyfulLangkah = [
          "Latihan intonasi suara dan gestur tubuh pidato menggunakan cermin di sudut kelas.",
          "Festival Pidato Lingkungan tingkat kelas di teras utama MI Mambaul Ulum Sumberduren dinilai langsung ustadzah.",
          "Tepuk tangan penghargaan gemuruh untuk setiap orator cilik."
        ];
        diferensiasiABK = "Bagi siswa penyandang hambatan kecemasan sosial (social anxiety), diperbolehkan membacakan pidatonya di depan lingkaran kelompok kecil beranggotakan 3 orang terlebih dahulu untuk membangun rasa percaya diri.";
        lkpdJudul = "LKPD Menulis Teks Pidato Persuasif Sungai Krucil";
        lkpdTujuan = "Menyusun kerangka pidato persuasif yang logis tentang kelestarian lingkungan Krucil.";
        lkpdAlatBahan = ["Lembar kerangka pidato", "Alat tulis"];
        lkpdLangkahKerja = [
          "Tentukan judul pidato persuasifmu (contoh: Jagalah Air Sungai Krucil Kita!).",
          "Tulis bagian pembuka dengan salam khas MI Mambaul Ulum dan ucapan penghormatan pada ustadz/ustadzah.",
          "Tuliskan 2 alasan mengapa membuang sampah ke sungai Krucil merugikan petani tebu di desa Sumberduren."
        ];
        lkpdPertanyaanDiskusi = [
          "Kalimat ajakan seperti apa yang paling tepat kamu gunakan untuk mengajak warga MI Mambaul Ulum menghemat air?",
          "Apa saja gestur tubuh yang baik saat berpidato di hadapan banyak orang?"
        ];
      }
      break;

    case "MAT":
      if (faseKey === "A") {
        cp = "Peserta didik dapat membilang, mengurutkan, dan melakukan penjumlahan/pengurangan bilangan cacah sampai dengan 20.";
        tp = "Menggunakan media batang bambu kecil di sekitar MI Mambaul Ulum Sumberduren, peserta didik mampu menghitung dan menjumlahkan dua bilangan cacah hasil penjumlahan hingga 20 dengan teliti.";
        mindfulLangkah = [
          "Duduk tenang berpasangan dengan teman di teras kelas MI Mambaul Ulum.",
          "Guru membunyikan lonceng kecil secara perlahan, siswa mendengarkan hingga suaranya benar-benar hilang untuk menenangkan pikiran.",
          "Memegang seikat potongan ranting bambu kecil dengan perasaan bersyukur atas anugerah alam pegunungan Krucil."
        ];
        meaningfulLangkah = [
          "Peserta didik menggunakan potongan batang bambu (sumber daya alam lokal Krucil) sebagai representasi konkret dari angka.",
          "Mendengar studi kasus: 'Ahmad mengumpulkan 7 batang bambu kering di dekat gerbang MI Mambaul Ulum. Fatimah mengumpulkan 6 batang bambu di pinggir sawah tebu Sumberduren. Berapa jumlah bambu mereka?'",
          "Menganalisis bahwa berhitung dengan benda nyata di sekitar madrasah sangat mempermudah pemahaman konsep matematika dasar."
        ];
        joyfulLangkah = [
          "Game berburu ranting bambu di halaman madrasah yang dibatasi area amannya oleh ustadz.",
          "Kuis kelompok cepat tepat penjumlahan dengan menebalkan angka di atas nampan pasir vulkanik lereng Argopuro.",
          "Tepuk tangan kemenangan bersama dengan tepuk ustadz-ustadzah."
        ];
        diferensiasiABK = "Peserta didik disalkulia (hambatan berhitung) diberikan batang bambu yang sudah dicat warna-warni kontras agar memudahkan pengelompokan satuan dan puluhan secara visual.";
        lkpdJudul = "LKPD Berhitung Ceria Batang Bambu Sumberduren";
        lkpdTujuan = "Melakukan penjumlahan bilangan cacah 1-20 menggunakan objek konkret agraris lokal.";
        lkpdAlatBahan = ["20 batang bambu kecil per anak", "Lembar kerja hitung"];
        lkpdLangkahKerja = [
          "Ambil kelompok batang bambu pertama sesuai angka di lembar kerja (misal: 8).",
          "Ambil kelompok batang bambu kedua (misal: 7).",
          "Gabungkan kedua kelompok batang bambu tersebut dan hitung totalnya secara berurutan."
        ];
        lkpdPertanyaanDiskusi = [
          "Jika kamu memiliki 12 batang bambu dan memberikan 5 kepada teman MI Mambaul Ulum, berapa sisa bambumu?",
          "Mengapa tanaman bambu di sekitar parit sungai Krucil harus kita jaga kelestariannya?"
        ];
      } else if (faseKey === "B") {
        cp = "Peserta didik dapat mengukur panjang dan berat benda menggunakan satuan baku, serta memperkirakan hasil pengukuran.";
        tp = "Peserta didik dapat mempraktikkan pengukuran luas sebidang tanah sawah tebu tiruan di halaman MI Mambaul Ulum Sumberduren menggunakan meteran gulung serta menyajikan datanya secara akurat.";
        mindfulLangkah = [
          "Membaca basmalah bersama ustadz di kelas 3 MI Mambaul Ulum Sumberduren.",
          "Bernapas teratur selama 1 menit, menyadari keseimbangan tubuh kita sebagai ciptaan Allah yang Maha Adil merancang ukuran segala sesuatu.",
          "Masing-masing siswa memegang penggaris kayunya dengan sikap siap belajar sungguh-sungguh."
        ];
        meaningfulLangkah = [
          "Mengaitkan materi luas persegi panjang dengan bentuk petak sawah tebu desa Sumberduren, Krucil.",
          "Ustadz menjelaskan satuan baku meter (m) dan sentimeter (cm) yang digunakan dalam mengukur tanah garapan warga.",
          "Menganalisis pentingnya ketepatan pengukuran luas lahan agar terhindar dari sengketa tanah antar-tetangga di Krucil, selaras dengan syariat kejujuran takaran dalam Islam."
        ];
        joyfulLangkah = [
          "Eksplorasi luar kelas: Mengukur area taman kelas yang berbentuk persegi panjang menggunakan meteran gulung secara berpasangan.",
          "Lomba menebak luas ubin teras masjid MI Mambaul Ulum Sumberduren dengan hadiah pensil warna.",
          "Saling bertukar salam tos matematika (Tepuk Angka) di akhir kegiatan."
        ];
        diferensiasiABK = "Siswa lamban belajar diberikan penggaris besar dengan angka yang tebal dan jelas, serta dibantu secara fisik oleh ustadz saat membentangkan meteran gulung.";
        lkpdJudul = "LKPD Mengukur Sawah Tebu Tiruan MI Mambaul Ulum";
        lkpdTujuan = "Menghitung luas daerah berbentuk persegi panjang menggunakan satuan baku m dan cm.";
        lkpdAlatBahan = ["Meteran gulung", "Kapur tulis untuk menggambar petak", "Alat tulis"];
        lkpdLangkahKerja = [
          "Buatlah kelompok beranggotakan 4 siswa.",
          "Gunakan meteran untuk mengukur panjang dan lebar petak persegi panjang yang digambar ustadz di lapangan madrasah.",
          "Kalikan panjang dengan lebar untuk menemukan luas petak sawah tebu tiruan tersebut."
        ];
        lkpdPertanyaanDiskusi = [
          "Jika panjang petak sawah tebu Sumberduren adalah 6 meter dan lebarnya 4 meter, berapakah luasnya?",
          "Mengapa pengukuran yang jujur dan adil sangat penting dalam kehidupan bermasyarakat di desa Krucil?"
        ];
      } else {
        cp = "Peserta didik dapat menyelesaikan masalah yang berkaitan dengan persentase, bagi hasil, dan aritmetika sosial sederhana.";
        tp = "Siswa mampu menghitung persentase bagi hasil pertanian tebu dengan sistem paron (50:50) atau maron antara pemilik lahan dan buruh tani di desa Sumberduren, Krucil secara jujur dan mandiri.";
        mindfulLangkah = [
          "Ustadz memandu pembacaan surah Al-Muthaffifin ayat 1-3 tentang ancaman bagi orang yang curang dalam menimbang dan menakar.",
          "Duduk hening selama 2 menit untuk menanamkan niat menjadi generasi MI Mambaul Ulum yang jujur dalam bermuamalah ekonomi.",
          "Menuliskan satu kata nilai integritas (misal: JUJUR, ADIL) di sudut atas lembar kerja."
        ];
        meaningfulLangkah = [
          "Mempelajari konsep persentase (%) dan aritmetika sosial terkait keuntungan, kerugian, dan sistem bagi hasil (syirkah) tradisional lereng Argopuro, Krucil.",
          "Menganalisis studi kasus riil: 'Pak Hasan, pemilik lahan sawah tebu di Sumberduren, membagi hasil panen bersih sebesar Rp 10.000.000 dengan sistem bagi hasil 60% untuk penggarap dan 40% untuk pemilik lahan. Berapa bagian masing-masing?'",
          "Mendiskusikan pentingnya kejelasan kontrak bagi hasil agar perekonomian masyarakat Krucil tumbuh berkah dan harmonis."
        ];
        joyfulLangkah = [
          "Bermain peran sebagai 'Juragan Tebu Jujur' dan 'Petani Penggarap Amanah' menyelesaikan transaksi bagi hasil di teras MI Mambaul Ulum.",
          "Membuat diagram lingkaran pembagian keuntungan panen tebu menggunakan karton hijau maroon.",
          "Kuis beregu berhadiah buah pisang Krucil segar hasil bumi setempat."
        ];
        diferensiasiABK = "Siswa diskalkulia berat dibantu menggunakan kalkulator edukasi atau kepingan koin kertas bernominal bulat agar memahami konsep bagi hasil secara fisik/taktil.";
        lkpdJudul = "LKPD Aritmetika Sosial Bagi Hasil Tebu Sumberduren";
        lkpdTujuan = "Menghitung nilai persentase bagi hasil pertanian agraris secara adil dan matematis.";
        lkpdAlatBahan = ["Karton bergambar diagram", "Koin kertas muamalah", "Alat tulis"];
        lkpdLangkahKerja = [
          "Berkumpullah bersama rekan satu kelompokmu (3 orang).",
          "Bacalah permasalahan bagi hasil panen kelapa atau tebu Sumberduren yang diberikan ustadz.",
          "Gunakan koin kertas untuk membagi porsi hasil panen sesuai persentase kontrak syirkah (misal 50% banding 50%)."
        ];
        lkpdPertanyaanDiskusi = [
          "Jika hasil penjualan tebu adalah Rp 8.000.000, berapa rupiahkah bagian petani penggarap jika porsinya 60%?",
          "Bagaimana matematika membantu ustadz dan ustadzah di MI Mambaul Ulum mengajarkan keadilan muamalah?"
        ];
      }
      break;

    case "IPAS":
      if (faseKey === "A") {
        cp = "Peserta didik mengenal anggota tubuh, panca indra, serta lingkungan alam dan sosial di sekitarnya dengan benar.";
        tp = "Melalui observasi panca indra di sekitar lingkungan madrasah, peserta didik dapat mengidentifikasi bagian tanaman tebu (daun, batang, akar) dan fungsinya dalam kehidupan agraris desa Sumberduren dengan tepat.";
        mindfulLangkah = [
          "Ustadz memandu siswa berdiri melingkar di halaman MI Mambaul Ulum Sumberduren.",
          "Pejamkan mata, dengarkan kicau burung di dahan bambu bantaran sungai Krucil, rasakan hangatnya matahari pagi menerpa wajah.",
          "Membuka mata perlahan, melafalkan doa keindahan alam: 'Subhanallah, indahnya ciptaan-Mu ya Allah.'"
        ];
        meaningfulLangkah = [
          "Siswa dipandu mendekati tanaman tebu yang ditanam di kebun madrasah Sumberduren.",
          "Menggunakan indra peraba (menyentuh daun tebu yang kesat), indra penglihat (mengamati batang tebu beruas), dan indra pengecap (mencicipi air tebu segar diperas ustadz).",
          "Mendiskusikan fungsi batang tebu sebagai penyimpan cadangan air manis yang dimanfaatkan warga Krucil menjadi gula."
        ];
        joyfulLangkah = [
          "Menggambar bagian-bagian tanaman tebu yang mereka amati di buku gambar menggunakan pewarna alami lereng Argopuro.",
          "Game 'Tebak Daun' membedakan daun tebu dengan daun bambu dekat sungai Krucil sambil bernyanyi.",
          "Mendapatkan stiker senyum kepedulian lingkungan dari ustadz."
        ];
        diferensiasiABK = "Anak dengan hambatan autisme dibantu menyentuh batang tebu secara perlahan dalam suasana tenang tanpa suara bising agar adaptasi sensoriknya nyaman.";
        lkpdJudul = "LKPD Observasi Panca Indra Tanaman Tebu Sumberduren";
        lkpdTujuan = "Menggunakan panca indra untuk mengamati struktur fisik tanaman tebu lokal.";
        lkpdAlatBahan = ["Sampel tanaman tebu lengkap akar-batang-daun", "Kaca pembesar", "Krayon"];
        lkpdLangkahKerja = [
          "Amati batang tebu dengan kaca pembesar, hitung jumlah ruasnya.",
          "Raba permukaan daun tebu yang kasar, laporkan apa yang kamu rasakan kepada ustadz.",
          "Gambarkan bentuk daun tebu yang memanjang pada kertas LKPD-mu."
        ];
        lkpdPertanyaanDiskusi = [
          "Bagian tebu mana yang rasanya manis saat kita kunyah?",
          "Mengapa akar tebu penting agar tanaman tidak roboh tertiup angin Krucil?"
        ];
      } else if (faseKey === "B") {
        cp = "Peserta didik menganalisis hubungan antara bentuk serta fungsi bagian tubuh pada manusia, pancaindra, siklus hidup makhluk hidup, dan siklus air di lingkungan setempat.";
        tp = "Peserta didik dapat menganalisis peran air sungai Krucil dalam siklus air daerah pegunungan serta pentingnya menjaga kelestarian vegetasi bambu untuk menjaga debit air desa Sumberduren.";
        mindfulLangkah = [
          "Duduk melingkar di aula MI Mambaul Ulum Sumberduren, mendengarkan lantunan ayat Al-Qur'an tentang penciptaan air (Surah Al-Anbiya ayat 30).",
          "Latihan visualisasi tenang: membayangkan tetesan air hujan meresap ke dalam tanah perbukitan Krucil yang subur.",
          "Menuliskan janji kecil: 'Saya tidak akan membuang sampah plastik ke parit madrasah.'"
        ];
        meaningfulLangkah = [
          "Mempelajari siklus air (evaporasi, kondensasi, presipitasi, infiltrasi) di kawasan pegunungan Argopuro Krucil.",
          "Menganalisis hubungan kelestarian hutan bambu di hulu sungai Krucil dengan ketersediaan air irigasi sawah tebu di desa Sumberduren saat musim kemarau.",
          "Wawancara mandiri dengan sesepuh desa Sumberduren mengenai perubahan aliran sungai Krucil dari masa ke masa."
        ];
        joyfulLangkah = [
          "Eksperimen menyaring air keruh sungai Krucil menggunakan media alami (pasir, batu kerikil, arang ampas tebu, ijuk) di halaman MI Mambaul Ulum.",
          "Presentasi hasil eksperimen penjernihan air secara antusias berkelompok di depan ustadz.",
          "Yel-yel peduli air: 'Sungai Krucil Bersih, Sawah Tebu Subur!'"
        ];
        diferensiasiABK = "Peserta didik dengan hambatan motorik halus dibantu memegang corong botol penyaring air oleh rekan kelompoknya agar proses eksperimen tetap inklusif.";
        lkpdJudul = "LKPD Eksperimen Filtrasi Air Sungai Krucil";
        lkpdTujuan = "Menganalisis metode filtrasi air sungai yang keruh menggunakan bahan alami lokal.";
        lkpdAlatBahan = ["Botol plastik bekas potong", "Pasir, kerikil, arang tebu, sabut kelapa", "Sampel air keruh sungai Krucil"];
        lkpdLangkahKerja = [
          "Susun bahan penyaring di dalam botol plastik terbalik mulai dari sabut, pasir, arang, hingga kerikil secara bertumpuk.",
          "Tuangkan air keruh sungai Krucil secara perlahan dari atas botol.",
          "Amati kejernihan air yang menetes keluar di dasar botol dan catat perbedaannya."
        ];
        lkpdPertanyaanDiskusi = [
          "Bahan penyaring apa yang menurutmu paling penting untuk menghilangkan warna keruh air sungai?",
          "Apa dampak bagi warga desa Sumberduren jika hutan di hulu sungai Krucil ditebang liar?"
        ];
      } else {
        cp = "Peserta didik mengidentifikasi sistem organ tubuh, transfer energi dalam ekosistem, serta pelestarian warisan budaya lokal daerahnya.";
        tp = "Peserta didik dapat menganalisis jaring-jaring makanan dalam ekosistem sawah tebu desa Sumberduren serta menyajikan solusi pelestarian predator alami ular sawah (burung hantu) secara ilmiah.";
        mindfulLangkah = [
          "Ketua kelas memimpin doa belajar di kelas 5 MI Mambaul Ulum Sumberduren.",
          "Siswa melakukan teknik hening cipta 1 menit menyadari keterkaitan rantai makanan yang Allah ciptakan secara seimbang (Mizan) di muka bumi.",
          "Menuliskan satu pertanyaan kritis tentang keseimbangan ekosistem agraris Krucil."
        ];
        meaningfulLangkah = [
          "Menganalisis rantai makanan di sawah tebu Sumberduren: Tebu (Produsen) -> Belalang/Tikus (Konsumen I) -> Katak/Ular Sawah (Konsumen II) -> Burung Elang Argopuro (Konsumen III).",
          "Mendiskusikan dampak negatif penyemprotan pestisida kimia berlebih di sawah tebu terhadap kualitas air sungai Krucil.",
          "Menganalisis pentingnya melestarikan predator tikus sawah seperti burung hantu (tyto alba) daripada membasminya, demi menjaga keseimbangan ekosistem pertanian Krucil."
        ];
        joyfulLangkah = [
          "Membuat diorama ranting karton tentang jaring-jaring makanan sawah tebu menggunakan limbah daun tebu kering di aula MI Mambaul Ulum.",
          "Lomba cerdas cermat ekosistem antar kelompok dengan bel penanda tepuk syukur.",
          "Sesi refleksi bersama ustadz/ustadzah di bawah pohon rindang madrasah."
        ];
        diferensiasiABK = "Siswa lamban belajar diberikan kartu bergambar hewan sawah tebu dengan keterangan rantai makanan yang sederhana dan berurutan nomor (1, 2, 3) untuk memudahkan pemahaman alur transfer energi.";
        lkpdJudul = "LKPD Jaring-Jaring Makanan Sawah Tebu Sumberduren";
        lkpdTujuan = "Menyusun skema jaring-jaring makanan pada ekosistem buatan sawah tebu agraris.";
        lkpdAlatBahan = ["Kartu gambar hewan sawah", "Kertas karton besar", "Lem & Spidol"];
        lkpdLangkahKerja = [
          "Tempelkan gambar 'Tebu Sumberduren' sebagai produsen utama di tengah karton.",
          "Tarik garis anak panah (menunjukkan transfer energi) menuju hewan yang memakan tebu (belalang, tikus).",
          "Lengkapi jaring jaring makanan tersebut hingga tingkat konsumen puncak/pengurai."
        ];
        lkpdPertanyaanDiskusi = [
          "Apa yang akan terjadi pada populasi tikus sawah jika warga Sumberduren menangkap habis ular sawah?",
          "Tuliskan usulanmu untuk mengurangi hama tikus di sawah tebu tanpa merusak lingkungan Krucil!"
        ];
      }
      break;

    case "PJOK":
      if (faseKey === "A") {
        cp = "Peserta didik mempraktikkan variasi pola gerak dasar lokomotor, non-lokomotor, dan manipulatif dalam berbagai olahraga permainan sederhana.";
        tp = "Peserta didik dapat mendemonstrasikan gerak dasar berlari dan melompati rintangan parit kecil sawah tebu secara aman di lapangan MI Mambaul Ulum Sumberduren dengan koordinasi tubuh yang baik.";
        mindfulLangkah = [
          "Ustadz memandu siswa melakukan pemanasan sendi secara berurutan dari kepala hingga kaki di lapangan madrasah.",
          "Berdiri tegak menghirup udara bersih lereng Pegunungan Argopuro, Krucil, mengembuskan perlahan sambil mengucap syukur atas kesehatan kaki.",
          "Mendengarkan instruksi ustadz dengan konsentrasi penuh."
        ];
        meaningfulLangkah = [
          "Guru menjelaskan bahwa kemampuan melompat sangat penting bagi warga agraris Sumberduren saat menyeberangi parit irigasi sawah tebu agar celana tidak basah.",
          "Mendemonstrasikan titik tumpuan kaki yang kuat saat melompat agar terhindar dari cidera terpeleset di tanah liat sawah.",
          "Menganalisis pentingnya kelenturan tubuh dan pemanasan dalam olahraga untuk menjaga kebugaran jasmani islami."
        ];
        joyfulLangkah = [
          "Melakukan permainan 'Melompati Parit Sawah Buatan' menggunakan rintangan kardus bekas hijau maroon di lapangan madrasah.",
          "Lomba lari estafet membawa pelepah daun tebu kecil bersama tim secara sportif.",
          "Pendinginan tubuh (stretching) sambil melantunkan shalawat nabi bersama ustadz."
        ];
        diferensiasiABK = "Siswa dengan kelemahan fisik/motorik kasar diberikan tinggi rintangan kardus yang paling rendah (hampir rata dengan tanah) agar dapat berpartisipasi tanpa takut terjatuh.";
        lkpdJudul = "LKPD Gerak Dasar Melompat Rintangan MI Mambaul Ulum";
        lkpdTujuan = "Mempraktikkan gerak dasar melompat dengan tumpuan satu kaki secara aman dan seimbang.";
        lkpdAlatBahan = ["Rintangan kardus/bilah bambu", "Peluit ustadz", "Lembar check-list guru"];
        lkpdLangkahKerja = [
          "Lakukan lari santai (jogging) sejauh 5 meter menuju area rintangan buatan.",
          "Lakukan lompatan melewati rintangan bilah bambu dengan menumpu pada satu kaki terkuatmu.",
          "Mendaratlah dengan kedua kaki mengeper bersamaan untuk menjaga keseimbangan tubuh."
        ];
        lkpdPertanyaanDiskusi = [
          "Bagaimana perasaanmu setelah berhasil melewati rintangan parit buatan tadi?",
          "Mengapa kita harus melakukan pemanasan sebelum melakukan gerakan melompat?"
        ];
      } else if (faseKey === "B") {
        cp = "Peserta didik mempraktikkan aktivitas kebugaran jasmani untuk meningkatkan daya tahan tubuh dan kekuatan otot secara disiplin.";
        tp = "Peserta didik dapat menguji daya tahan kardiorespiratori melalui aktivitas jalan mendaki (hiking) bukit sawah tebu desa Sumberduren, Krucil secara beregu dengan mematuhi aturan keselamatan.";
        mindfulLangkah = [
          "Membaca doa safar (bepergian) bersama ustadz sebelum memulai rute jalan sehat di gerbang MI Mambaul Ulum Sumberduren.",
          "Siswa memejamkan mata sejenak, mendengarkan kesunyian pagi perbukitan Krucil, meneguhkan niat menjaga kesehatan jasmani sebagai amanah Allah.",
          "Memeriksa kesiapan air minum di botol masing-masing dengan sikap tertib."
        ];
        meaningfulLangkah = [
          "Menjelaskan kaitan antara berjalan kaki mendaki lereng tebu Sumberduren dengan peningkatan kapasitas paru-paru dan kekuatan otot kaki.",
          "Menganalisis rute perjalanan agraris lokal, mengamati sistem pengairan sawah, dan bertegur sapa dengan ramah kepada petani Krucil yang berpapasan.",
          "Membahas pentingnya kekompakan tim dalam menjaga barisan agar tidak ada teman yang tertinggal di jalan setapak bukit."
        ];
        joyfulLangkah = [
          "Jalan sehat mendaki bukit tebu rute pendek sekitar 1 km yang sejuk dan asri di bawah panduan ustadz/ustadzah.",
          "Game pos pengetahuan di tengah perjalanan: menjawab kuis keagamaan dan kebangsaan secara beregu.",
          "Makan bekal bersama hasil bumi lokal (ubi rebus, pisang Krucil) di pos peristirahatan masjid desa setempat."
        ];
        diferensiasiABK = "Bagi anak dengan asma atau keterbatasan stamina, disediakan pos istirahat lebih awal dan ditempatkan di barisan depan agar kecepatannya dapat dipantau langsung oleh ustadz pendamping.";
        lkpdJudul = "LKPD Jalan Sehat Agraris Bukit Sumberduren";
        lkpdTujuan = "Mengukur respons denyut nadi sebelum dan sesudah aktivitas jalan mendaki perbukitan.";
        lkpdAlatBahan = ["Stopwatch/Jam tangan", "Lembar pencatat denyut nadi", "Botol air minum"];
        lkpdLangkahKerja = [
          "Hitung denyut nadimu selama 1 menit saat posisi istirahat sebelum berjalan, catat angkanya.",
          "Ikuti jalan sehat rute mendaki bukit tebu desa Sumberduren bersama kelompokmu secara tertib.",
          "Sesampainya di pos peristirahatan, hitung kembali denyut nadimu selama 1 menit dan bandingkan datanya."
        ];
        lkpdPertanyaanDiskusi = [
          "Mengapa denyut nadimu menjadi lebih cepat setelah berjalan mendaki bukit tebu Krucil?",
          "Bagaimana cara kelompokmu saling membantu saat ada teman yang merasa lelah di jalan?"
        ];
      } else {
        cp = "Peserta didik menganalisis dan mempraktikkan gerak seni bela diri serta aktivitas fisik untuk pemeliharaan kesehatan tubuh secara konsisten.";
        tp = "Peserta didik dapat mempraktikkan kombinasi gerak dasar pencak silat lokal (langkah, pasang, tangkisan) dikombinasikan dengan gerak tari pecut Madura secara harmonis di halaman MI Mambaul Ulum.";
        mindfulLangkah = [
          "Ustadz memandu pembacaan doa pembuka latihan pencak silat secara khusyuk bersila di lapangan madrasah.",
          "Melakukan hening cipta 1 menit untuk mengendalikan emosi, meresapi makna bahwa silat adalah alat pertahanan diri dan penolong sesama, bukan untuk kesombongan.",
          "Mengambil napas dalam-dalam, menyalurkan energi ketenangan ke seluruh tubuh."
        ];
        meaningfulLangkah = [
          "Mempelajari gerakan langkah dan kuda-kuda kokoh yang terinspirasi dari ketangguhan fisik para petani tebu lereng Argopuro Krucil.",
          "Menganalisis filosofi silat lokal yang berpadu dengan seni tari pecut khas Madura-Jawa di Probolinggo sebagai warisan budaya bangsa yang wajib dilestarikan.",
          "Mendiskusikan pentingnya melatih disiplin diri, menghormati ustadz/ustadzah, dan menjaga kerukunan antarteman MI Mambaul Ulum Sumberduren."
        ];
        joyfulLangkah = [
          "Latihan jurus silat berpasangan secara koreografis aman dengan iringan rebana atau tabuhan bambu tradisional.",
          "Lomba unjuk bakat jurus silat antarkelas di depan dewan juri ustadz-ustadzah MI Mambaul Ulum.",
          "Yel-yel penutup: 'Pesilat MI Mambaul Ulum, Sehat Fisik, Mulia Akhlak!'"
        ];
        diferensiasiABK = "Siswa hiperaktif disalurkan energinya dengan diberikan peran memimpin yel-yel gerakan kuda-kuda silat di depan kelas agar melatih kepemimpinan dan fokus energinya.";
        lkpdJudul = "LKPD Praktik Jurus Silat Lokal MI Mambaul Ulum";
        lkpdTujuan = "Mendemonstrasikan kombinasi gerak kuda-kuda, pukulan, dan tangkisan silat secara harmonis.";
        lkpdAlatBahan = ["Panduan gambar jurus silat", "Peluit ustadz"];
        lkpdLangkahKerja = [
          "Lakukan kuda-kuda tengah kokoh dengan kaki melebar seluas bahu.",
          "Praktikkan gerakan pukulan depan lurus sebanyak 5 kali secara bergantian kaki tumpu.",
          "Lakukan tangkisan atas untuk melindungi area kepala dari serangan imajiner."
        ];
        lkpdPertanyaanDiskusi = [
          "Apa kegunaan kuda-kuda yang kokoh dalam pencak silat dan kehidupan sehari-hari?",
          "Tuliskan satu nilai luhur budi pekerti yang kamu pelajari dari olahraga pencak silat hari ini!"
        ];
      }
      break;

    case "SENI":
      if (faseKey === "A") {
        cp = "Peserta didik mampu mengamati, mengenali, dan memanipulasi bahan alam sekitar untuk membuat karya seni rupa dua dimensi.";
        tp = "Materi seni rupa: peserta didik dapat mendesain kolase gambar masjid MI Mambaul Ulum Sumberduren menggunakan bahan alam daun tebu kering dan ranting bambu Krucil dengan rapi dan indah.";
        mindfulLangkah = [
          "Duduk tenang di lantai teras MI Mambaul Ulum Sumberduren yang bersih.",
          "Ustadzah meminta siswa memejamkan mata, memegang sehelai daun tebu kering di tangan, meraba tekstur seratnya secara mindful.",
          "Melafalkan basmalah perlahan untuk memulai aktivitas berkreasi seni dengan hati bahagia."
        ];
        meaningfulLangkah = [
          "Guru menunjukkan sketsa sederhana bangunan kubah masjid MI Mambaul Ulum Sumberduren di papan tulis.",
          "Mendiskusikan pemanfaatan limbah perkebunan seperti daun tebu kering (sogolan) yang melimpah di Sumberduren, Krucil sebagai bahan seni bernilai tinggi (upcycling).",
          "Menganalisis bahwa keindahan karya seni adalah cerminan dari keindahan ciptaan Allah SWT yang menyukai keindahan (Innahallaha jamilun yuhibbul jamal)."
        ];
        joyfulLangkah = [
          "Aktivitas menggunting dan menempel daun tebu kering membentuk bagian atap dan dinding sketsa masjid diiringi lantunan sholawat merdu.",
          "Pameran meja keliling (gallery walk) di mana siswa saling mengagumi karya kolase teman sebangkunya.",
          "Saling memberikan jempol apresiasi dan ucapan 'Karyamu bagus sekali!'"
        ];
        diferensiasiABK = "Peserta didik tunawicara dipasangkan dengan teman yang responsif untuk membantu berbagi lem kertas, serta diberikan panduan guntingan daun tebu yang sudah dipotong kecil-kecil agar lebih mudah menempel.";
        lkpdJudul = "LKPD Seni Kolase Daun Tebu Masjid MI Mambaul Ulum";
        lkpdTujuan = "Membuat karya seni rupa kolase dua dimensi memanfaatkan bahan organik lokal.";
        lkpdAlatBahan = ["Sketsa gambar masjid madrasah", "Daun tebu kering", "Gunting & Lem kayu"];
        lkpdLangkahKerja = [
          "Kumpulkan daun tebu kering yang bersih di sekitar lingkungan madrasah.",
          "Gunting daun tebu kering tersebut menyesuaikan bentuk pola jendela, pintu, dan atap masjid pada kertas gambar.",
          "Oleskan lem secukupnya, tempelkan guntingan daun tebu dengan rapi dan tekan perlahan hingga melekat."
        ];
        lkpdPertanyaanDiskusi = [
          "Bahan alam apa saja yang kamu gunakan untuk membuat kolase masjid MI Mambaul Ulum hari ini?",
          "Bagaimana cara memanfaatkan limbah daun tebu kering di desa Sumberduren agar lingkungan tetap bersih?"
        ];
      } else if (faseKey === "B") {
        cp = "Peserta didik mampu merancang, membuat, dan mengevaluasi karya seni rupa tiga dimensi menggunakan bahan lokal daerahnya.";
        tp = "Peserta didik dapat merancang dan menganyam wadah sederhana terbuat dari bambu tali yang tumbuh subur di lereng sungai Krucil sebagai produk kriya tradisional bernilai pakai.";
        mindfulLangkah = [
          "Membaca doa belajar bersama ustadz di bawah saung halaman MI Mambaul Ulum Sumberduren.",
          "Latihan pernapasan hening: mencium aroma khas bambu basah Krucil, memfokuskan konsentrasi pikiran pada gerakan jemari.",
          "Menuliskan satu kata semangat di buku harian: 'Sabar, ulet, dan tekun.'"
        ];
        meaningfulLangkah = [
          "Ustadz menghadirkan pengrajin anyaman bambu tradisional dari desa Sumberduren sebagai narasumber demonstrasi seni.",
          "Menganalisis struktur serat bambu yang lentur dan kuat serta teknik menganyam dasar 'pola silang satu' (single weave).",
          "Mendiskusikan fungsi ekonomis wadah bambu (besek) bagi warga Krucil untuk wadah hasil bumi tebu atau sayuran menuju pasar Krucil, mengurangi ketergantungan plastik sekali pakai."
        ];
        joyfulLangkah = [
          "Aktivitas menganyam bersama ustadz dan pengrajin di halaman madrasah yang teduh diiringi lagu daerah Jawa-Madura Probolinggo.",
          "Saling membantu merapikan anyaman bambu milik teman yang kesulitan mengunci anyamannya.",
          "Pameran hasil karya anyaman di mading luar MI Mambaul Ulum Sumberduren."
        ];
        diferensiasiABK = "Anak lamban belajar diberikan pita anyaman kertas berwarna kontras terlebih dahulu sebelum beralih ke bilah bambu asli, agar ia memahami pola anyaman dasar dengan lebih mudah tanpa risiko terkena sembilu bambu.";
        lkpdJudul = "LKPD Seni Kriya Anyaman Bambu Sungai Krucil";
        lkpdTujuan = "Menerapkan teknik dasar menganyam bilah bambu/kertas untuk menghasilkan produk fungsional.";
        lkpdAlatBahan = ["Bilah bambu tipis halus/Pita kertas warna", "Gunting", "Klip kertas penjepit"];
        lkpdLangkahKerja = [
          "Siapkan bilah bambu vertikal (pakan) dan bilah bambu horizontal (lungsin) di atas meja belajar.",
          "Masukkan bilah horizontal menyelingi bilah vertikal dengan rumus lompat satu bilah (atas-bawah-atas).",
          "Kencangkan anyaman hingga rapat, jepit ujungnya dengan klip kertas agar tidak lepas."
        ];
        lkpdPertanyaanDiskusi = [
          "Sebutkan 3 benda fungsional yang bisa dibuat dari anyaman bambu di sekitar desa Sumberduren!",
          "Mengapa sikap ulet dan sabar sangat dibutuhkan saat kita sedang menganyam bambu?"
        ];
      } else {
        cp = "Peserta didik mampu menciptakan karya seni rupa dua atau tiga dimensi yang menunjukkan penguasaan teknik, komposisi warna, dan perspektif bertema kearifan lokal.";
        tp = "Peserta didik dapat melukis pemandangan bentang alam sawah tebu Sumberduren berlatar belakang Pegunungan Argopuro, Krucil menggunakan teknik gradasi warna cat air secara ekspresif.";
        mindfulLangkah = [
          "Ustadzah memandu siswa berdiri menghadap ke arah selatan, melihat keindahan barisan Pegunungan Argopuro yang berkabut dari jendela kelas MI Mambaul Ulum.",
          "Hening 1 menit merenungi kekayaan alam agraris Probolinggo, melafalkan doa tadabbur alam secara syahdu.",
          "Mempersiapkan kuas dan palet warna di meja dengan perasaan tenang dan damai."
        ];
        meaningfulLangkah = [
          "Mempelajari teknik pencampuran warna (mixing colors) untuk menghasilkan gradasi hijau sawah tebu, biru pegunungan Argopuro Krucil, dan kuning keemasan mentari pagi.",
          "Menganalisis garis horizon dan perspektif jauh-dekat dalam lukisan pemandangan agraris desa Sumberduren.",
          "Mendiskusikan peran seni lukis dalam mempromosikan keindahan desa Sumberduren agar dikenal luas sebagai daerah agraris yang subur dan berkah."
        ];
        joyfulLangkah = [
          "Aktivitas melukis langsung (live painting) di halaman madrasah dengan melihat pemandangan sawah tebu sekitar secara langsung.",
          "Pameran lukisan mini bertajuk 'Galeri Hijau Argopuro MI Mambaul Ulum' yang mengundang ustadz-ustadzah kelas lain sebagai pengunjung.",
          "Foto bersama memegang lukisan masing-masing dengan senyum bangga."
        ];
        diferensiasiABK = "Anak dengan hambatan motorik kasar (seperti cerebral palsy ringan) diperbolehkan menggunakan teknik lukis jari (finger painting) menggunakan spons lembut agar ia tetap dapat mengekspresikan gradasi warna pemandangan dengan nyaman.";
        lkpdJudul = "LKPD Melukis Gradasi Pemandangan Alam Krucil";
        lkpdTujuan = "Menerapkan teknik gradasi warna cat air untuk menggambarkan perspektif bentang alam lokal.";
        lkpdAlatBahan = ["Kertas gambar tebal/Karton", "Cat air & Palet", "Kuas berbagai ukuran & Air"];
        lkpdLangkahKerja = [
          "Buat sketsa pensil tipis-tipis garis cakrawala pegunungan Argopuro dan pola petak sawah tebu Sumberduren.",
          "Sapukan cat air warna biru tua di puncak gunung, bergradasi menjadi biru muda di bagian bawah lereng.",
          "Sapukan warna hijau tua pada petak sawah tebu terdekat, dan hijau kekuningan untuk petak sawah yang lebih jauh."
        ];
        lkpdPertanyaanDiskusi = [
          "Warna cat air apa saja yang kamu campurkan untuk mendapatkan efek gradasi pegunungan Argopuro Krucil?",
          "Bagaimana caramu menjaga kebersihan meja kelas setelah selesai beraktivitas menggunakan cat air?"
        ];
      }
      break;

    case "ENG":
      if (faseKey === "A") {
        cp = "Peserta didik memahami dan merespons instruksi lisan sangat sederhana dalam bahasa Inggris di dalam kelas dan lingkungan terdekat.";
        tp = "Peserta didik dapat mengidentifikasi nama-nama hewan ternak (farm animals) di sekitar desa Sumberduren, Krucil dalam bahasa Inggris secara lisan dengan pelafalan yang baik.";
        mindfulLangkah = [
          "Ustadzah menyapa murid dengan ucapan hangat: 'Good morning, students!' dijawab kompak 'Good morning, Ustadzah!'",
          "Pejamkan mata selama 30 detik, membayangkan hewan ternak kesayangan mereka di pekarangan rumah agraris Sumberduren.",
          "Membuka mata dan mengucap 'Bismillah, let's speak English!' dengan senyum gembira."
        ];
        meaningfulLangkah = [
          "Ustadzah menunjukkan flashcards bertuliskan 'Cow' (sapi perah Krucil), 'Goat' (kambing lokal), dan 'Chicken' (ayam halaman MI Mambaul Ulum).",
          "Mendengar studi kasus kontekstual: 'Warga desa Sumberduren, Krucil memelihara cow untuk diambil susu segarnya yang lezat.'",
          "Membiasakan pengucapan (pronunciation) kosakata bahasa Inggris agraris dengan bantuan visual ustadzah."
        ];
        joyfulLangkah = [
          "Bermain game 'Mimic the Sound' (Meniru suara hewan ternak dan menyebut namanya dalam bahasa Inggris secara beregu).",
          "Lagu anak interaktif 'Old MacDonald Had a Farm' yang liriknya diganti menjadi 'Ustadz Ahmad Had a Farm in Sumberduren, E-I-E-I-O.'",
          "Tos gembira (High Five) bersama ustadzah dalam bahasa Inggris."
        ];
        diferensiasiABK = "Bagi siswa lamban belajar dibantu dengan mainan replika plastik hewan ternak (3D miniatures) agar dapat menggabungkan indra perabaan dengan pelafalan kata 'Cow' atau 'Goat'." ;
        lkpdJudul = "LKPD Farm Animals of Sumberduren Village";
        lkpdTujuan = "Mencocokkan gambar hewan ternak lokal dengan kosakata bahasa Inggris yang tepat.";
        lkpdAlatBahan = ["Lembar mencocokkan garis", "Pensil warna"];
        lkpdLangkahKerja = [
          "Amati gambar sapi perah khas Krucil pada lembar kerja.",
          "Tarik garis lurus dari gambar sapi menuju tulisan kata 'C-O-W' yang bercetak tebal.",
          "Warnai gambar kambing (Goat) menggunakan krayon kesukaanmu."
        ];
        lkpdPertanyaanDiskusi = [
          "What is the English word for 'Kambing' that you saw in Sumberduren today?",
          "Sebutkan suara dari 'Chicken' yang biasa membangunkanmu sholat subuh di Krucil!"
        ];
      } else if (faseKey === "B") {
        cp = "Peserta didik memahami petunjuk arah sederhana (directions) dan deskripsi lokasi dalam bahasa Inggris lisan dan tulisan.";
        tp = "Siswa dapat menyusun kalimat penunjuk arah sederhana dari gerbang MI Mambaul Ulum Sumberduren menuju ke Pasar Tradisional Krucil menggunakan kosakata bahasa Inggris (Go straight, Turn left, Turn right) secara komunikatif.";
        mindfulLangkah = [
          "Membuka kelas dengan doa pembuka majelis dalam bahasa Inggris bersama ustadz di kelas 4 MI Mambaul Ulum.",
          "Melakukan pernapasan teratur menyadari arah kompas bumi ciptaan Allah, menghadap kiblat secara penuh kesadaran.",
          "Mempersiapkan peta petunjuk arah buatan di atas meja belajar."
        ];
        meaningfulLangkah = [
          "Mempelajari kosakata arah mata angin dan navigasi jalan: Go straight (jalan lurus), Turn left (belok kiri), Turn right (belok kanan), Map (peta) di wilayah Krucil Probolinggo.",
          "Guru menggambar peta rute jalan dari gerbang sekolah MI Mambaul Ulum Sumberduren melewati jembatan sungai Krucil hingga sampai ke Pasar Krucil.",
          "Menganalisis pentingnya memiliki peta arah hidup (kompas iman) agar tidak tersesat dalam kehidupan, dianalogikan dengan peta penunjuk arah jalan."
        ];
        joyfulLangkah = [
          "Permainan peran 'The Tour Guide of Krucil': Satu murid ditutup matanya dibimbing arahnya dalam bahasa Inggris oleh rekan sekelompok menuju ke bendera MI.",
          "Lagu penunjuk arah kompas berirama riang disertai gerakan tangan mengitari meja kelas.",
          "Tepuk tangan gembira apresiasi 'English Champion' dari ustadz."
        ];
        diferensiasiABK = "Bagi siswa disleksia diberikan panah penunjuk arah jalan berukuran besar berwarna merah untuk belok kanan dan biru belok kiri, agar terbantu membedakan arah kiri-kanan secara visual.";
        lkpdJudul = "LKPD Finding the Way to Krucil Traditional Market";
        lkpdTujuan = "Menuliskan urutan petunjuk arah jalan sederhana dalam bahasa Inggris berdasarkan denah lokasi lokal.";
        lkpdAlatBahan = ["Denah rute MI Mambaul Ulum ke Pasar Krucil", "Alat tulis"];
        lkpdLangkahKerja = [
          "Amati titik awal gerbang MI Mambaul Ulum Sumberduren pada peta.",
          "Ikuti garis jalan dan lengkapi titik-titik petunjuk jalan (contoh: Go straight on Sumberduren street, then turn left at the bridge).",
          "Tuliskan kata penutup petunjuk arah ketika telah sampai di Pasar Tradisional Krucil."
        ];
        lkpdPertanyaanDiskusi = [
          "How do you say 'Belok Kanan' and 'Belok Kiri' in English?",
          "Mengapa sikap membantu memberikan penunjuk jalan yang jujur kepada orang asing mencerminkan akhlak mulia?"
        ];
      } else {
        cp = "Peserta didik mampu menyusun teks deskriptif sederhana tulis dan lisan tentang orang, benda, atau tempat wisata/sosial sekitar dengan kaidah kebahasaan yang benar.";
        tp = "Peserta didik dapat mengarang teks deskriptif pendek (5-7 kalimat) bertema 'My Beautiful Village, Sumberduren' dalam bahasa Inggris menggunakan kata sifat (adjectives) dan tata bahasa (simple present tense) yang tepat.";
        mindfulLangkah = [
          "Ustadzah meminta siswa melipat tangan, merilekskan otot bahu, dan menarik napas dalam pagi pegunungan Argopuro yang segar.",
          "Hening sejenak selama 1 menit membayangkan keindahan hijau subur bukit tebu Sumberduren, meresapi kecintaan pada tanah air lahiriah.",
          "Membuka buku dengan senyum optimis siap mengarang karya tulis bahasa Inggris."
        ];
        meaningfulLangkah = [
          "Mempelajari fungsi sosial dan struktur teks deskriptif (Identification dan Description) dalam bahasa Inggris.",
          "Membahas penggunaan kata sifat agraris: beautiful (indah), green (hijau), fresh (segar), sweet (manis), friendly (ramah) untuk menggambarkan desa Sumberduren, Krucil.",
          "Menganalisis kaitan antara menjaga keindahan alam desa dengan rasa syukur atas anugerah geografi Indonesia yang subur makmur."
        ];
        joyfulLangkah = [
          "Membuat 'Mading Mini Keindahan Sumberduren' berkelompok di dinding aula MI Mambaul Ulum dihiasi anyaman bambu kecil.",
          "Presentasi membaca nyaring teks karangan deskriptif di depan ustadzah layaknya duta wisata cilik Krucil.",
          "Saling memberikan bintang kertas apresiasi pada lembar karya teman."
        ];
        diferensiasiABK = "Siswa lamban belajar diberikan kerangka kalimat rumpang (fill-in-the-blank sentences) seperti 'My village is ... (beautiful/ugly)' untuk memudahkan merangkai kalimat deskripsi yang utuh.";
        lkpdJudul = "LKPD Descriptive Writing of Sumberduren Village";
        lkpdTujuan = "Menyusun paragraf deskriptif sederhana tentang lingkungan tempat tinggal agraris pedesaan.";
        lkpdAlatBahan = ["Kertas mading mini", "Krayon warna", "Lembar draf menulis"];
        lkpdLangkahKerja = [
          "Draf lah 5 kata sifat yang menggambarkan sawah tebu atau sungai di desa Sumberduren.",
          "Tuliskan kalimat pertama (Identification) untuk mengenalkan nama desamu (contoh: I live in Sumberduren, Krucil).",
          "Tuliskan 4 kalimat pendukung (Description) yang menceritakan sawah tebu yang hijau, susu sapi perah yang manis, dan warga yang ramah."
        ];
        lkpdPertanyaanDiskusi = [
          "What is your favorite place in Sumberduren village? Describe it in one English sentence!",
          "Mengapa menulis keindahan desa kita sendiri dalam bahasa Inggris bisa bermanfaat bagi kemajuan MI Mambaul Ulum Sumberduren?"
        ];
      }
      break;
  }
  
  // Create 1-4 scale Rubrics
  const rubrik: RubrikItem[] = [
    {
      kriteria: "Pemahaman Konsep Materi (" + mapelObj.label + ")",
      skor1: "Belum mampu mengidentifikasi konsep dasar materi agraris meskipun dibimbing penuh oleh ustadz.",
      skor2: "Mampu menyebutkan sebagian kecil konsep materi terkait lingkungan Sumberduren dengan bantuan stimulus.",
      skor3: "Mampu menjelaskan konsep materi secara mandiri dan menghubungkannya dengan konteks agraris Krucil.",
      skor4: "Mampu menganalisis secara mendalam konsep materi, mengaitkannya dengan nilai syukur/Pancasila di MI Mambaul Ulum secara fasih."
    },
    {
      kriteria: "Keaktifan Aktivitas Pembelajaran 3M",
      skor1: "Siswa pasif dalam tahap Mindful, Meaningful, dan Joyful, serta enggan berkolaborasi dengan teman.",
      skor2: "Siswa berpartisipasi hanya saat diinstruksikan ustadz secara langsung, kurang inisiatif dalam diskusi.",
      skor3: "Siswa aktif mengikuti seluruh langkah 3M, berdiskusi dengan santun, serta membantu kelompok piket/praktik.",
      skor4: "Siswa sangat antusias memimpin yel-yel/game syukur, berinisiatif tinggi melestarikan halaman madrasah, dan menjadi tutor sebaya."
    },
    {
      kriteria: "Penyelesaian Tugas LKPD Kontekstual",
      skor1: "Lembar LKPD tidak diisi atau diselesaikan dengan coretan tidak rapi tanpa pemahaman.",
      skor2: "LKPD diselesaikan sebagian (kurang dari 50% jawaban benar) dan terlambat mengumpulkan kepada ustadzah.",
      skor3: "LKPD diselesaikan tepat waktu dengan mayoritas jawaban benar (70%-90%) dan analisis agraris tertulis cukup baik.",
      skor4: "LKPD diselesaikan dengan sempurna, tulisan rapi dan dihias indah, disertai analisis kritis yang sangat cerdas tentang Sumberduren."
    }
  ];
  
  // Create 200-word reading text
  readingText = `Bahan Bacaan Pendidik dan Peserta Didik
MI Mambaul Ulum Sumberduren, Kecamatan Krucil, Kabupaten Probolinggo, Jawa Timur

Desa Sumberduren terletak di daerah lereng Pegunungan Argopuro, tepatnya di wilayah Kecamatan Krucil, Probolinggo. Kawasan pegunungan ini dianugerahi oleh Allah SWT tanah vulkanis subur, hawa udara yang sejuk, serta air mengalir jernih dari sungai Krucil setempat. Keberadaan sungai setempat sangat vital dalam menghidupi sektor pertanian pedesaan, terutama dalam mengairi hamparan sawah tebu dan kebun bambu warga setempat. Sejak dahulu kala, warga desa Sumberduren yang merupakan perpaduan harmonis antara suku Madura dan suku Jawa hidup rukun berdampingan, mengedepankan tradisi gotong royong, toleransi beragama, dan budaya agraris yang ramah lingkungan.

Di tengah-tengah lingkungan pedesaan yang sejuk ini, berdiri MI Mambaul Ulum Sumberduren sebagai benteng pendidikan Islam dan moral dasar bagi anak-anak desa. Dipimpin oleh para ustadz dan ustadzah yang ikhlas mengabdi, madrasah ini berkomitmen mengintegrasikan pembelajaran akademik dengan kearifan lokal lingkungan sekitar melalui pendekatan Deep Learning yang mencakup tiga tahapan utama: Mindful, Meaningful, dan Joyful (3M). Di masjid madrasah, sebelum belajar dimulai, para peserta didik dibiasakan untuk membacakan doa asmaul husna, melakukan tadabbur alam singkat, serta menenangkan pikiran. Pembelajaran tidak hanya terjadi di dalam ruang kelas berdinding kayu, melainkan juga secara aktif mengeksplorasi sawah tebu desa Sumberduren, menguji kejernihan sungai setempat, serta mengamati kegiatan muamalah jual beli di Pasar Tradisional Krucil. 

Melalui pembelajaran kontekstual agraris, para ustadz mengajarkan bahwa merawat sawah tebu, membuang sampah pada tempatnya, menjaga kelestarian air sungai Krucil, serta menghormati sesama ustadz dan ustadzah di madrasah adalah bagian integral dari bukti nyata iman kepada Allah SWT. Dengan demikian, lulusan MI Mambaul Ulum Sumberduren diharapkan tidak hanya memiliki pemahaman ilmu pengetahuan yang cerdas secara akademik, melainkan juga berakhlakul karimah, mencintai kebudayaan lokal daerahnya, serta memiliki semangat pengabdian sosial yang tinggi bagi kemajuan desa tercinta, Sumberduren, Krucil.`;

  return {
    id,
    fase: faseKey,
    kelas: faseObj.kelas,
    mapel: mapelObj.label,
    tema,
    alokasiWaktu: `${alokasiMenit} Menit (3 JP x 35 Menit)`,
    capaianPembelajaran: cp,
    tujuanPembelajaran: tp,
    mindful: {
      deskripsi: "Tahap awal melatih fokus emosional, spiritual, serta kesadaran penuh (mindfulness) islami sebelum pembelajaran di MI Mambaul Ulum Sumberduren.",
      langkah: mindfulLangkah
    },
    meaningful: {
      deskripsi: "Tahap inti menghubungkan materi teoretis dengan kehidupan nyata masyarakat agraris pedesaan dan alam pegunungan Krucil secara mendalam.",
      langkah: meaningfulLangkah
    },
    joyful: {
      deskripsi: "Tahap akhir menutup pembelajaran dengan apresiasi gembira, yel-yel syukur, pameran karya agraris, serta evaluasi interaktif yang menyenangkan.",
      langkah: joyfulLangkah
    },
    diferensiasiABK,
    asesmenDiagnostik: "Asesmen Diagnostik Non-Kognitif berupa observasi kesiapan emosi pagi hari peserta didik saat berbaris menyalami ustadz di depan gerbang MI Mambaul Ulum Sumberduren, serta kesiapan buku pegangan.",
    asesmenFormatif: "Asesmen Formatif berupa check-list pengamatan ustadz/ustadzah selama praktik di lapangan (aktivitas menganyam, melompat rintangan, atau kerja kelompok musyawarah) dan penilaian partisipasi aktif.",
    asesmenSumatif: "Asesmen Sumatif berupa pengisian lembar kerja peserta didik (LKPD) kontekstual dan presentasi lisan hasil karya kelompok kecil.",
    rubrik,
    lkpd: {
      judul: lkpdJudul,
      tujuan: lkpdTujuan,
      alatBahan: lkpdAlatBahan,
      langkahKerja: lkpdLangkahKerja,
      pertanyaanDiskusi: lkpdPertanyaanDiskusi
    },
    bahanBacaan: readingText
  };
}

// Generate the full set of 24 (or 48) pre-defined modules for all combinations of 3 Fases and 8 Mapels
export function generateAllCombinations(tema: string, alokasiMenit: number): ModulAjar[] {
  const result: ModulAjar[] = [];
  const fases: FaseKey[] = ["A", "B", "C"];
  const mapels: MapelKey[] = ["PAI", "PPKN", "IND", "MAT", "IPAS", "PJOK", "SENI", "ENG"];
  
  for (const f of fases) {
    for (const m of mapels) {
      result.push(generateSingleModul(f, m, tema, alokasiMenit));
    }
  }
  return result;
}
