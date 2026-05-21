import { OpportunityItem } from '../types';

// Helper to generate rich HTML content
const JOB_TEMPLATE = (desc: string, reqs: string[], benefits: string[]) => `
  <div class="space-y-4">
    <div>
      <h4 class="font-bold text-gray-900 mb-2">Deskripsi Pekerjaan</h4>
      <p>${desc}</p>
    </div>
    <div>
      <h4 class="font-bold text-gray-900 mb-2">Tanggung Jawab & Kualifikasi</h4>
      <ul class="list-disc pl-5 space-y-1">
        ${reqs.map(r => `<li>${r}</li>`).join('')}
      </ul>
    </div>
    <div>
      <h4 class="font-bold text-gray-900 mb-2">Keuntungan</h4>
      <ul class="list-disc pl-5 space-y-1">
        ${benefits.map(b => `<li>${b}</li>`).join('')}
      </ul>
    </div>
  </div>
`;

// --- DATA UTAMA (FIXED) ---
const CORE_DATA: OpportunityItem[] = [
  // --- BEASISWA (10 Items) ---
  { 
    id: 101, 
    title: "Beasiswa NTB Gemilang S1 Dalam Negeri", 
    organization: "Pemprov NTB", 
    location: "Seluruh Indonesia", 
    type: 'BEASISWA', 
    deadline_date: "2026-12-31", 
    posted_date: "3 hari lalu", 
    is_new: true, 
    summary_text: "Beasiswa penuh untuk putra-putri NTB berprestasi.", 
    detail_text: JOB_TEMPLATE(
      "Program unggulan Pemprov NTB untuk mencetak SDM unggul. Mencakup biaya SPP penuh hingga lulus dan biaya hidup bulanan bagi mahasiswa asal NTB yang berkuliah di universitas mitra.",
      ["KTP NTB Asli", "Lulusan SMA/SMK 2 tahun terakhir", "Nilai rata-rata rapor minimal 8.0", "Aktif dalam organisasi kepemudaan", "Tidak sedang menerima beasiswa lain"],
      ["Biaya Pendidikan Full (UKT)", "Living Cost bulanan", "Biaya Buku & Riset", "Pelatihan Kepemimpinan"]
    ),
    requirements_list: ["KTP NTB", "Rapor > 8.0"], 
    benefits_list: ["Full Cover", "Uang Saku"],
    registration_link: "https://beasiswa-ntb.org",
    contact_info: { method: 'WEB', value: 'https://beasiswa-ntb.org' },
    logo_color_class: "bg-blue-100 text-blue-600",
    status: 'OPEN'
  },
  { 
    id: 102, 
    title: "Beasiswa Djarum Plus 2026", 
    organization: "Djarum Foundation", 
    location: "Nasional", 
    type: 'BEASISWA', 
    deadline_date: "2026-11-30", 
    posted_date: "1 minggu lalu", 
    is_new: false, 
    summary_text: "Pelatihan soft skills dan uang saku 1 tahun.", 
    detail_text: JOB_TEMPLATE(
      "Program Djarum Beasiswa Plus merupakan beasiswa prestasi yang memberikan kesempatan bagi mahasiswa dari berbagai jurusan untuk mengembangkan karakter dan kepemimpinan.",
      ["Mahasiswa S1/D4 semester 4", "IPK minimum 3.20", "Aktif berorganisasi", "Lolos tes tertulis dan wawancara"],
      ["Uang saku Rp 1.000.000/bulan", "Nation Building Camp", "Leadership Training", "Jaringan alumni luas"]
    ),
    requirements_list: ["Semester 4", "IPK > 3.20"], 
    benefits_list: ["Training", "Uang Saku"],
    registration_link: "https://djarumbeasiswaplus.org",
    contact_info: { method: 'WEB', value: 'https://djarumbeasiswaplus.org' },
    logo_color_class: "bg-red-100 text-red-600",
    status: 'OPEN'
  },
  { 
    id: 103, 
    title: "Beasiswa Santri Baznas", 
    organization: "Baznas RI", 
    location: "Mataram", 
    type: 'BEASISWA', 
    deadline_date: "2026-11-15", 
    posted_date: "2 hari lalu", 
    is_new: true, 
    summary_text: "Bantuan pendidikan untuk santri aktif berprestasi.", 
    detail_text: JOB_TEMPLATE(
      "Diperuntukkan bagi santri aktif yang sedang menempuh pendidikan di Perguruan Tinggi Keagamaan Islam (PTKI) mitra Baznas.",
      ["Santri aktif mukim minimal 1 tahun", "Surat rekomendasi Pimpinan Ponpes", "Hafalan Qur'an minimal 1 Juz", "Dari keluarga kurang mampu (SKTM)"],
      ["Bantuan UKT", "Pembinaan", "Uang saku bulanan"]
    ),
    requirements_list: ["Santri Aktif", "SKTM"], 
    benefits_list: ["UKT", "Pembinaan"],
    registration_link: "#",
    contact_info: { method: 'WHATSAPP', value: '6281907000000', person_name: 'Panitia Baznas' },
    logo_color_class: "bg-green-100 text-green-600",
    status: 'OPEN'
  },
  { 
    id: 104, 
    title: "KIP Kuliah Merdeka", 
    organization: "Kemendikbud Ristek", 
    location: "Nasional", 
    type: 'BEASISWA', 
    deadline_date: "2026-12-01", 
    posted_date: "5 hari lalu", 
    is_new: false, 
    summary_text: "Akses kuliah gratis bagi siswa kurang mampu.", 
    detail_text: JOB_TEMPLATE(
      "Kartu Indonesia Pintar Kuliah (KIP-Kuliah) adalah jaminan negara untuk siswa berpotensi akademik namun terkendala ekonomi.",
      ["Siswa SMA/SMK lulusan tahun ini atau 2 tahun sebelumnya", "Memiliki KIP Sekolah atau terdata di DTKS", "Lulus seleksi masuk PTN/PTS"],
      ["Bebas biaya pendidikan", "Bantuan biaya hidup (klaster wilayah)"]
    ),
    requirements_list: ["DTKS/KIP", "Lulus PTN/PTS"], 
    benefits_list: ["Gratis Kuliah", "Biaya Hidup"],
    registration_link: "#",
    contact_info: { method: 'WEB', value: 'https://kip-kuliah.kemdikbud.go.id' },
    logo_color_class: "bg-blue-50 text-blue-800",
    status: 'OPEN'
  },

  // --- LOWONGAN KERJA (Updated with Simulations) ---
  { 
    id: 201, 
    title: "Admin Media Sosial", 
    organization: "Lombok E-Commerce", 
    location: "Mataram", 
    type: 'LOWONGAN', 
    deadline_date: "2026-11-10", 
    posted_date: "2 hari lalu", 
    is_urgent: true,
    salary_range: "Rp 2.500.000 - 3.500.000",
    summary_text: "Mengelola konten Instagram dan TikTok toko oleh-oleh.", 
    detail_text: JOB_TEMPLATE(
      "Kami mencari talenta kreatif untuk mengelola akun media sosial toko oleh-oleh terbesar di Mataram. Anda akan bertanggung jawab atas branding dan interaksi pelanggan.",
      ["Wanita, maks 28 tahun", "Paham algoritma IG/TikTok", "Bisa CapCut/Canva", "Komunikatif dan teliti"],
      ["Gaji Pokok", "Bonus Penjualan", "Makan Siang"]
    ),
    requirements_list: ["Bisa Editing Video", "Komunikatif"], 
    registration_link: "#",
    contact_info: { method: 'WHATSAPP', value: '6287812345678', person_name: 'Ibu Hidayah (HRD)' },
    logo_color_class: "bg-pink-100 text-pink-600",
    status: 'OPEN'
  },
  { 
    id: 202, 
    title: "Barista (Part Time)", 
    organization: "Kopi Sembalun", 
    location: "Lombok Timur", 
    type: 'LOWONGAN', 
    deadline_date: "2026-11-15", 
    posted_date: "Hari ini", 
    salary_range: "Rp 1.500.000 (Part Time)",
    summary_text: "Dicari barista berpengalaman manual brew.", 
    detail_text: JOB_TEMPLATE(
      "Bergabung dengan coffee shop dengan view Rinjani. Shift sore-malam, cocok untuk mahasiswa.",
      ["Pria/Wanita", "Pengalaman min 6 bulan", "Bisa Latte Art (Nilai plus)", "Jujur dan ramah"],
      ["Gaji Harian", "Tips", "Training Kopi"]
    ),
    requirements_list: ["Pengalaman Barista"], 
    registration_link: "#",
    contact_info: { method: 'EMAIL', value: 'hrd@kopisembalun.com', person_name: 'Manager Operasional' },
    logo_color_class: "bg-brown-100 text-amber-800",
    status: 'OPEN'
  },
  { 
    id: 203, 
    title: "Staff Administrasi Desa", 
    organization: "Kantor Desa Senggigi", 
    location: "Lombok Barat", 
    type: 'LOWONGAN', 
    deadline_date: "2026-11-20", 
    posted_date: "4 hari lalu", 
    salary_range: "Sesuai APBDes",
    summary_text: "Membantu pelayanan surat menyurat warga.", 
    detail_text: JOB_TEMPLATE(
      "Membantu Sekretaris Desa dalam pengelolaan arsip dan pelayanan administrasi kependudukan warga.",
      ["Lulusan SMA/D3", "Menguasai Ms. Word & Excel", "KTP setempat diutamakan", "Rapi dan sopan"],
      ["Honor Tetap", "BPJS Ketenagakerjaan"]
    ),
    requirements_list: ["Ms. Office", "KTP Lokal"], 
    registration_link: "#",
    contact_info: { method: 'WALK_IN', value: 'Kantor Desa Senggigi, Jl. Raya Senggigi No. 1' },
    logo_color_class: "bg-gray-200 text-gray-700",
    status: 'OPEN'
  },
  { 
    id: 204, 
    title: "Tenaga Penenun Songket", 
    organization: "Desa Sukarara", 
    location: "Lombok Tengah", 
    type: 'LOWONGAN', 
    deadline_date: "2026-12-01", 
    posted_date: "1 minggu lalu", 
    salary_range: "Borongan (Rp 500rb - 1jt / kain)",
    summary_text: "Dicari penenun wanita untuk proyek ekspor.", 
    detail_text: JOB_TEMPLATE(
      "Kami mendapat pesanan ekspor ke Eropa. Membutuhkan 20 penenun tambahan untuk pengerjaan motif Subahnale.",
      ["Wanita", "Bisa menenun alat gedogan", "Teliti dan rapi", "Bisa bekerja di rumah masing-masing"],
      ["Upah Borongan Tinggi", "Bahan Benang Disediakan"]
    ),
    requirements_list: ["Bisa Menenun"], 
    registration_link: "#",
    contact_info: { method: 'WHATSAPP', value: '6281234567890', person_name: 'Ketua Koperasi' },
    logo_color_class: "bg-orange-100 text-orange-600",
    status: 'OPEN'
  },
  { 
    id: 206, 
    title: "Resepsionis Hotel", 
    organization: "Hotel Santika Mataram", 
    location: "Mataram", 
    type: 'LOWONGAN', 
    deadline_date: "2026-11-30", 
    posted_date: "1 hari lalu", 
    is_urgent: true,
    salary_range: "UMR Mataram",
    summary_text: "Frontliner hotel berbintang.", 
    detail_text: JOB_TEMPLATE(
      "Menjadi wajah pertama yang menyambut tamu hotel. Menangani check-in/check-out dan keluhan tamu.",
      ["Pria/Wanita, tinggi min 160cm", "Bisa Bahasa Inggris Aktif", "Berpenampilan menarik", "Bersedia shifting"],
      ["Gaji UMR", "Service Charge", "BPJS"]
    ),
    requirements_list: ["Bahasa Inggris", "Good Looking"], 
    registration_link: "#",
    contact_info: { method: 'EMAIL', value: 'recruitment@santikamataram.com', person_name: 'HR Manager' },
    logo_color_class: "bg-blue-100 text-blue-800",
    status: 'OPEN'
  },
  // --- SPESIFIK REQUEST: APRIL 2 EVENT (2026) ---
  { 
    id: 999, 
    title: "Dies Natalis KMH Lotim FH Unram", 
    organization: "KMH Lotim", 
    location: "FH Universitas Mataram", 
    type: 'KEGIATAN', 
    deadline_date: "2026-04-02", 
    posted_date: "Terjadwal", 
    summary_text: "Perayaan ulang tahun Keluarga Mahasiswa Hukum Lombok Timur.", 
    detail_text: JOB_TEMPLATE(
      "Mengundang seluruh anggota dan alumni KMH Lotim untuk hadir dalam acara Dies Natalis Akbar 2026. Akan ada pentas seni, orasi ilmiah, dan temu kangen lintas angkatan. Dresscode: Adat Sasak Modern.",
      ["Anggota KMH Lotim", "Alumni", "Mahasiswa Hukum Umum"],
      ["Sertifikat", "Konsumsi", "Doorprize Menarik", "Hiburan Gendang Beleq"]
    ),
    requirements_list: ["Mahasiswa/Alumni", "Bawa Undangan"], 
    registration_link: "#",
    contact_info: { method: 'WHATSAPP', value: '6281999888777', person_name: 'Panitia Dies Natalis' },
    logo_color_class: "bg-red-600 text-white",
    status: 'OPEN'
  }
];

// --- GENERATOR KEGIATAN RAMAI 2026 ---
// Fungsi ini memaksa setiap bulan di tahun 2026 ada minimal 10 kegiatan
const generateBusyCalendar = (): OpportunityItem[] => {
  const events: OpportunityItem[] = [];
  
  // Expanded lists to avoid repetition
  const eventTitles = [
    "Pelatihan Digital Marketing", "Senam Jantung Sehat", "Bazar UMKM Lokal", "Workshop Tenun Sasak",
    "Seminar Anti KDRT", "Posyandu Lansia", "Lomba Masak Ares", "Diskusi Hukum Adat",
    "Job Fair Mataram", "Pemeriksaan Kesehatan Gratis", "Donor Darah PMI", "Kelas Ibu Hamil",
    "Festival Budaya Desa", "Pelatihan Bahasa Inggris", "Rapat Koordinasi Desa",
    "Pentas Seni Sekolah", "Pasar Murah Sembako", "Vaksinasi Rabies Gratis", "Lomba Pidato Bahasa Sasak",
    "Workshop Pengolahan Sampah", "Pelatihan Menjahit", "Kursus Komputer Dasar", "Festival Bau Nyale",
    "Parade Gendang Beleq", "Lomba Foto Wisata", "Seminar Parenting Islami"
  ];
  const locations = [
    "Mataram", "Lombok Barat", "Lombok Timur", "Lombok Tengah", "Lombok Utara", 
    "Senggigi", "Kuta Mandalika", "Sembalun", "Praya", "Selong"
  ];
  const orgs = [
    "Dispora", "Dinkes", "Komunitas Pemuda", "Pemdes", "LSM Perempuan", 
    "Karang Taruna", "Dinas Pariwisata", "Rumah BUMN", "Universitas Mataram", "Koperasi Wanita"
  ];

  let idCounter = 3000;
  const year = 2026; // TARGET YEAR ONLY

  // Loop through all 12 months
  for (let month = 1; month <= 12; month++) {
    // REQUIREMENT: Minimal 10 events per month. 
    // Random between 10 and 15 events.
    const eventsInMonth = Math.floor(Math.random() * 6) + 10; 
    
    for (let i = 0; i < eventsInMonth; i++) {
      const day = Math.floor(Math.random() * 28) + 1; // Days 1-28 safe for all months
      
      // Strict Padding Format YYYY-MM-DD
      const monthStr = month < 10 ? `0${month}` : `${month}`;
      const dayStr = day < 10 ? `0${day}` : `${day}`;
      const dateStr = `${year}-${monthStr}-${dayStr}`;

      // Skip collision with special event (Dies Natalis KMH)
      if (dateStr === "2026-04-02") continue;

      const randomTitle = eventTitles[Math.floor(Math.random() * eventTitles.length)];
      const randomOrg = orgs[Math.floor(Math.random() * orgs.length)];
      const randomLoc = locations[Math.floor(Math.random() * locations.length)];
      const colors = ['blue','green','red','orange','purple','pink','teal','indigo'];
      
      events.push({
        id: idCounter++,
        title: randomTitle,
        organization: randomOrg,
        location: randomLoc,
        type: 'KEGIATAN',
        deadline_date: dateStr, // Strict format YYYY-MM-DD
        posted_date: "Terjadwal",
        summary_text: `Kegiatan masyarakat bulan ${month}/${year}. Terbuka untuk umum.`,
        detail_text: `<p>Ikuti ${randomTitle} di ${randomLoc}. Kegiatan ini bertujuan untuk memberdayakan masyarakat. Daftarkan diri anda segera.</p>`,
        requirements_list: ["Umum", "Sehat Jasmani", "Membawa Alat Tulis"],
        benefits_list: ["Snack", "Ilmu Bermanfaat", "Sertifikat"],
        contact_info: { method: 'WHATSAPP', value: '62810000000', person_name: 'Panitia Acara' },
        logo_color_class: `bg-${colors[Math.floor(Math.random()*colors.length)]}-500 text-white`,
        status: 'OPEN'
      });
    }
  }

  return events;
};

// Combine Core Data with Busy Calendar Data
export const INFO_DATA = [...CORE_DATA, ...generateBusyCalendar()];
