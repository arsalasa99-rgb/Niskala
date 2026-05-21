
const LOREM_NEWS_CONTENT = `
  <p class="mb-4"><strong>Mataram (Info Hari Ini)</strong> - Dalam perkembangan terbaru yang menarik perhatian publik, fenomena ini menjadi topik hangat di berbagai kalangan masyarakat. Berbagai ahli telah memberikan pandangan mereka mengenai dampak jangka panjang yang mungkin ditimbulkan.</p>
  <p class="mb-4">Data statistik menunjukkan peningkatan signifikan dalam sebulan terakhir. "Kami melihat tren positif yang harus terus didukung oleh kebijakan yang tepat," ujar salah satu pengamat lokal saat ditemui di kantornya, Senin lalu.</p>
  <h3 class="font-bold text-lg mb-2 text-slate-800">Langkah Antisipasi</h3>
  <p class="mb-4">Pemerintah daerah bersama dengan komunitas terkait telah menyusun strategi komprehensif. Fokus utama saat ini adalah memastikan stabilitas dan keberlanjutan program yang telah berjalan. Masyarakat dihimbau untuk tetap tenang namun waspada terhadap perubahan informasi yang cepat.</p>
  <p class="mb-4">Selain itu, peran teknologi digital juga tidak bisa dikesampingkan. Integrasi sistem informasi diharapkan dapat memangkas birokrasi dan mempercepat akses layanan bagi warga yang membutuhkan.</p>
  <h3 class="font-bold text-lg mb-2 text-slate-800">Harapan Ke Depan</h3>
  <p>Ke depannya, sinergi antara sektor swasta dan publik diharapkan semakin kuat. Tantangan global memang tidak mudah, namun dengan gotong royong, optimisme pertumbuhan tetap terjaga di angka yang menjanjikan.</p>
`;

export const SAFE_NEWS_DATA = [
  // --- DAERAH (NTB FOCUSED) ---
  {
    id: 101,
    title: "Prakiraan Cuaca: Waspada Angin Kencang di Pesisir Selatan Lombok",
    category: "Daerah",
    time: "30 menit lalu",
    image: "https://images.unsplash.com/photo-1592210454132-7a6f9ffa08da?q=80&w=800&auto=format&fit=crop",
    excerpt: "BMKG merilis peringatan dini terkait potensi gelombang tinggi hingga 4 meter di perairan selatan NTB.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 105,
    title: "Jadwal Samsat Keliling Wilayah Mataram Minggu Ini",
    category: "Daerah",
    time: "4 jam lalu",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop",
    excerpt: "Simak jadwal dan lokasi pelayanan perpanjangan STNK keliling. Hindari antrian panjang di kantor pusat.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 109,
    title: "Panen Raya Jagung di Dompu Melimpah, Harga Stabil",
    category: "Daerah",
    time: "6 jam lalu",
    image: "https://images.unsplash.com/photo-1625246333195-5519a49d89f0?q=80&w=800",
    excerpt: "Petani jagung di Kabupaten Dompu menyambut gembira hasil panen tahun ini yang meningkat 20%.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 110,
    title: "Sirkuit Mandalika Siap Gelar Event Balap Nasional",
    category: "Daerah",
    time: "1 hari lalu",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=800",
    excerpt: "Persiapan teknis telah mencapai 95%. Wisatawan mulai memadati area Kuta Mandalika.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 111,
    title: "Festival Tenun Sukarara Tarik Minat Turis Asing",
    category: "Daerah",
    time: "1 hari lalu",
    image: "https://images.unsplash.com/photo-1596263576924-4af87786d2a7?q=80&w=800",
    excerpt: "Desa wisata Sukarara kembali menggelar festival tahunan untuk mempromosikan kain songket khas Lombok.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 112,
    title: "Pemprov NTB Galakkan Program Zero Waste di Sekolah",
    category: "Daerah",
    time: "2 hari lalu",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800",
    excerpt: "Edukasi pemilahan sampah sejak dini menjadi fokus utama dinas lingkungan hidup tahun ini.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 113,
    title: "Perbaikan Jalan Bypass BIL-Mandalika Rampung",
    category: "Daerah",
    time: "2 hari lalu",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800",
    excerpt: "Akses menuju kawasan ekonomi khusus kini lebih mulus dan diterangi lampu jalan tenaga surya.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 114,
    title: "Harga Cabai Rawit di Pasar Bertais Mulai Turun",
    category: "Daerah",
    time: "3 hari lalu",
    image: "https://images.unsplash.com/photo-1595855793393-27df8d98342e?q=80&w=800",
    excerpt: "Pasokan dari Lombok Timur melimpah, harga bumbu dapur kembali normal jelang akhir pekan.",
    content: LOREM_NEWS_CONTENT
  },

  // --- NASIONAL ---
  {
    id: 102,
    title: "Kebijakan Baru Subsidi Energi Berlaku Mulai Bulan Depan",
    category: "Nasional",
    time: "1 jam lalu",
    image: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?q=80&w=800&auto=format&fit=crop",
    excerpt: "Pemerintah pusat mengumumkan skema penyaluran subsidi listrik dan BBM yang lebih tepat sasaran.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 108,
    title: "Pertumbuhan Ekonomi Indonesia Triwulan III Positif",
    category: "Nasional",
    time: "3 jam lalu",
    image: "https://images.unsplash.com/photo-1526304640152-d4619684e484?q=80&w=800&auto=format&fit=crop",
    excerpt: "BPS mencatat pertumbuhan ekonomi yang stabil didorong oleh konsumsi rumah tangga dan ekspor.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 115,
    title: "Presiden Resmikan Bendungan Baru di Jawa Tengah",
    category: "Nasional",
    time: "5 jam lalu",
    image: "https://images.unsplash.com/photo-1585669929729-01439294e773?q=80&w=800",
    excerpt: "Infrastruktur ini diharapkan dapat mengairi 5.000 hektar sawah dan mencegah banjir.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 116,
    title: "Timnas Indonesia Persiapkan Laga Uji Coba",
    category: "Nasional",
    time: "12 jam lalu",
    image: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?q=80&w=800",
    excerpt: "Pelatih memanggil 3 pemain naturalisasi baru untuk memperkuat lini pertahanan.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 117,
    title: "Aturan Wajib Pajak UMKM Dipermudah",
    category: "Nasional",
    time: "1 hari lalu",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=800",
    excerpt: "Direktorat Jenderal Pajak meluncurkan aplikasi pencatatan keuangan sederhana untuk pedagang pasar.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 118,
    title: "Kemenhub Siapkan Mudik Gratis Lebaran Tahun Ini",
    category: "Nasional",
    time: "1 hari lalu",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800",
    excerpt: "Kuota mudik gratis kapal laut dan bus akan ditambah dua kali lipat.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 119,
    title: "Festival Film Indonesia Umumkan Nominasi",
    category: "Nasional",
    time: "2 hari lalu",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800",
    excerpt: "Film bertema budaya lokal mendominasi kategori film terbaik tahun ini.",
    content: LOREM_NEWS_CONTENT
  },

  // --- KESEHATAN ---
  {
    id: 103,
    title: "Tips Menjaga Pola Tidur Berkualitas di Tengah Kesibukan",
    category: "Kesehatan",
    time: "2 jam lalu",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=800&auto=format&fit=crop",
    excerpt: "Ahli kesehatan menyarankan rutinitas 'sleep hygiene' untuk meningkatkan produktivitas harian.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 106,
    title: "Mengenal Gejala Awal Diabetes Melitus Tipe 2",
    category: "Kesehatan",
    time: "1 hari lalu",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop",
    excerpt: "Deteksi dini sangat penting. Ketahui tanda-tanda perubahan fisik yang sering diabaikan.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 120,
    title: "Manfaat Jalan Kaki 30 Menit Setiap Pagi",
    category: "Kesehatan",
    time: "2 hari lalu",
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?q=80&w=800",
    excerpt: "Studi terbaru menunjukkan jalan kaki rutin dapat menurunkan risiko penyakit jantung hingga 30%.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 121,
    title: "Waspada Demam Berdarah di Musim Pancaroba",
    category: "Kesehatan",
    time: "3 hari lalu",
    image: "https://images.unsplash.com/photo-1584036561566-b43f1f43ad7c?q=80&w=800",
    excerpt: "Dinkes menghimbau masyarakat mengaktifkan kembali gerakan 3M Plus di lingkungan rumah.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 122,
    title: "Makanan Tinggi Zat Besi untuk Cegah Anemia",
    category: "Kesehatan",
    time: "4 hari lalu",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800",
    excerpt: "Sayuran hijau dan kacang-kacangan adalah sumber zat besi murah dan mudah didapat.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 123,
    title: "Pentingnya Sunscreen Meski di Dalam Ruangan",
    category: "Kesehatan",
    time: "5 hari lalu",
    image: "https://images.unsplash.com/photo-1556228720-1916327b9ef8?q=80&w=800",
    excerpt: "Sinar UV tetap bisa menembus kaca jendela dan merusak kolagen kulit.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 124,
    title: "Resep Jamu Tradisional Peningkat Imunitas",
    category: "Kesehatan",
    time: "1 minggu lalu",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800",
    excerpt: "Campuran jahe, kunyit, dan serai terbukti ampuh menjaga stamina tubuh.",
    content: LOREM_NEWS_CONTENT
  },

  // --- EDUKASI ---
  {
    id: 104,
    title: "Pentingnya Literasi Digital bagi Generasi Muda",
    category: "Edukasi",
    time: "3 jam lalu",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    excerpt: "Kementerian Kominfo menggencarkan program literasi untuk menangkal hoaks di media sosial.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 107,
    title: "Program Beasiswa LPDP Tahap 2 Segera Dibuka",
    category: "Edukasi",
    time: "1 hari lalu",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop",
    excerpt: "Kesempatan bagi putra-putri daerah untuk melanjutkan studi jenjang Magister dan Doktoral.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 125,
    title: "Tips Mengatur Waktu Belajar Efektif",
    category: "Edukasi",
    time: "2 hari lalu",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800",
    excerpt: "Teknik Pomodoro bisa membantu fokus belajar tanpa merasa cepat lelah.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 126,
    title: "Kursus Bahasa Inggris Gratis untuk Warga Desa",
    category: "Edukasi",
    time: "3 hari lalu",
    image: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?q=80&w=800",
    excerpt: "Karang Taruna desa membuka kelas bahasa setiap akhir pekan di balai desa.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 127,
    title: "Mengenal Coding Sejak Dini: Perlukah?",
    category: "Edukasi",
    time: "4 hari lalu",
    image: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=800",
    excerpt: "Logika pemrograman melatih kemampuan pemecahan masalah pada anak-anak.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 128,
    title: "Perpusnas Luncurkan Ribuan E-Book Gratis",
    category: "Edukasi",
    time: "5 hari lalu",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?q=80&w=800",
    excerpt: "Akses buku berkualitas kini hanya dalam genggaman melalui aplikasi iPusnas.",
    content: LOREM_NEWS_CONTENT
  },
  {
    id: 129,
    title: "Webinar Parenting: Mendidik Anak Era Digital",
    category: "Edukasi",
    time: "1 minggu lalu",
    image: "https://images.unsplash.com/photo-1484807352052-23338990c6c6?q=80&w=800",
    excerpt: "Bagaimana menyeimbangkan screen time dan interaksi sosial anak?",
    content: LOREM_NEWS_CONTENT
  }
];
