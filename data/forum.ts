import { ForumThread } from '../types';

export const FORUM_DATA: ForumThread[] = [
  // --- 1. ADAT: MERARIQ KODEQ ---
  {
    id: 1,
    topic: 'Adat',
    title: "Bagaimana menyikapi 'Merariq' yang dilakukan tanpa sepengetahuan orang tua pihak perempuan?",
    body_text: "Tabe wargi sari. Saya ingin bertanya mewakili sepupu saya. Anaknya (perempuan, 16 tahun) dibawa lari (merariq) tadi malam. Orang tua tidak setuju karena masih sekolah kelas 2 SMA. Pihak laki-laki (usia 19 tahun) dan keluarganya bersikeras ini sudah adat dan 'aib' kalau dipulangkan. Apakah adat benar-benar membenarkan membawa lari anak di bawah umur tanpa restu? Bagaimana kami harus bertindak malam ini? Mohon pencerahan dari sisi awig-awig Sasak dan hukum negara.",
    author_alias: "Inaq Reni",
    is_anonymous: false,
    likes_count: 842,
    is_liked: true,
    replies_count: 45,
    created_at: "2 jam lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
      {
        id: 101,
        author_name: "H. Lalu Wirmaja",
        author_role: 'Tokoh Adat',
        content: "Walaikum salam wr. wb. Terima kasih Inaq Reni sudah bertanya. Ini adalah kesalahpahaman fatal yang sering terjadi dan harus diluruskan.\n\nSecara filosofi luhur adat Sasak, 'Merariq' itu artinya lari/melarikan, TAPI tujuannya adalah membangun rumah tangga yang mulia (sakinah), bukan merusak masa depan 'dedara' (gadis). Awig-awig di banyak desa adat sekarang sudah selaras dengan hukum negara dan logika kemaslahatan umat.\n\nJika 'bina' (calon pengantin) masih di bawah umur (belum 19 tahun), maka Praja atau Kliang (Kepala Dusun) WAJIB melakukan tindakan 'Menyandal' atau memisahkan keduanya segera. Ini BUKAN pelanggaran adat, justru ini adalah PENEGAKAN adat untuk melindungi marwah keluarga dan masa depan anak. Adat Sasak sangat memuliakan perempuan. Jika dipaksakan menikah dini hanya karena alasan 'sudah dibawa lari', itu bukan adat, tapi penyimpangan yang berlindung di balik kata adat.\n\nLangkah taktis malam ini:\n1. Lapor segera ke Kepala Desa dan Babinsa.\n2. Lakukan mediasi untuk pemisahan (bukan pernikahan).\n3. Pastikan anak perempuan dikembalikan ke orang tua untuk melanjutkan sekolah.",
        likes_count: 456,
        created_at: "1 jam lalu",
        is_verified: true,
        is_liked: false,
        sub_comments: [
          { id: 1011, author_name: "Inaq Reni", content: "Matur tampiasih Mamiq. Pihak laki-laki bilang sudah 'tejamah' (disentuh) jadi harus nikah. Itu bagaimana Miq?", created_at: "55 menit lalu" },
          { id: 1012, author_name: "H. Lalu Wirmaja", content: "Itu sering jadi senjata intimidasi. Jangan takut. Visum bisa membuktikan. Kalaupun terjadi sesuatu, solusinya bukan menikahkan anak di bawah umur yang akan menambah masalah (stunting, cerai muda, kemiskinan). Hukum negara melindungi korban anak. Jangan kalah gertak.", created_at: "50 menit lalu" },
          { id: 1013, author_name: "Pemuda Sasak", content: "Setuju Miq! Jangan jadikan adat tameng untuk nafsu. Kasihan masa depannya.", created_at: "30 menit lalu" },
          { id: 1014, author_name: "Amaq Seran", content: "Tapi Miq, kalau dipulangkan apa tidak jadi omongan tetangga seumur hidup?", created_at: "25 menit lalu" },
          { id: 1015, author_name: "H. Lalu Wirmaja", content: "Lebih baik jadi omongan tetangga 1-2 bulan daripada menderita seumur hidup karena putus sekolah dan KDRT. Kita harus ubah pola pikir ini.", created_at: "20 menit lalu" }
        ]
      },
      {
        id: 102,
        author_name: "Sarah, S.H.",
        author_role: 'Ahli Hukum',
        content: "Izin menambahkan dari perspektif hukum positif, Inaq. Berdasarkan UU Perkawinan No. 16 Tahun 2019, batas usia minimal menikah adalah 19 tahun untuk pria DAN wanita. \n\nKUA pasti akan MENOLAK pencatatan nikah ini. Jika mereka memaksa nikah siri, risikonya sangat besar bagi perempuan (tidak punya buku nikah, anak sulit akta, tidak ada hak waris/gono-gini). \n\nLebih serius lagi, pihak laki-laki bisa dijerat UU Perlindungan Anak (Pasal 332 KUHP melarikan anak di bawah umur) dengan ancaman pidana penjara maksimal 7 tahun. Gunakan argumen ini saat mediasi. Pihak desa (Kades/Kadus) juga bisa kena sanksi jika memfasilitasi pernikahan anak. Saran saya: Segera jemput, minta pendampingan Pade.id atau UPTD PPA daerah setempat.",
        likes_count: 298,
        created_at: "45 menit lalu",
        is_verified: true,
        is_liked: true,
        sub_comments: [
           { id: 1021, author_name: "Bale Mediasi", content: "Betul Bu Sarah. Kami di Bale Mediasi sering menangani kasus ini. Kebanyakan berhasil dipulangkan setelah diberi pengertian hukum.", created_at: "20 menit lalu" },
           { id: 1022, author_name: "Inaq Reni", content: "Terima kasih Bu Sarah. Saya jadi lebih berani bicara nanti malam.", created_at: "15 menit lalu" },
           { id: 1023, author_name: "Mahasiswa Hukum", content: "Gaspol Bu! Edukasi terus biar gak ada lagi korban merariq kodeq.", created_at: "10 menit lalu" }
        ]
      },
      {
        id: 103,
        author_name: "Baiq Mawar",
        author_role: 'User',
        content: "Saya pernah mengalami ini 5 tahun lalu, Inaq. Waktu itu saya kelas 3 SMP. Saya nangis-nangis minta pulang tapi keluarga takut aib. Akhirnya saya nikah. \n\nDan hasilnya? 6 bulan kemudian saya cerai karena suami tidak kerja dan sering main tangan. Sekarang saya janda muda, ijazah SMP pun nanggung. \n\nTolong Inaq, selamatkan sepupu Inaq. Jangan biarkan dia seperti saya. Aib itu bisa hilang, tapi penyesalan seumur hidup itu nyata. Jemput dia pulang!",
        likes_count: 545,
        created_at: "30 menit lalu",
        is_verified: false,
        is_liked: false,
        sub_comments: [
           { id: 1031, author_name: "Lale Manis", content: "Mbak Mawar peluk jauh... 😢 Terima kasih sudah sharing.", created_at: "28 menit lalu" },
           { id: 1032, author_name: "Inaq Reni", content: "Ya Allah, sedih dengarnya Baiq. Insyaallah saya akan perjuangkan ponakan saya.", created_at: "25 menit lalu" },
           { id: 1033, author_name: "Dian P.", content: "Mbak Mawar, sekarang masih bisa lanjut paket C lho. Jangan patah semangat ya.", created_at: "20 menit lalu" },
           { id: 1034, author_name: "Baiq Mawar", content: "Iya mbak Dian, sekarang lagi proses daftar paket C dibantu teman-teman Pade.id.", created_at: "5 menit lalu" }
        ]
      }
    ]
  },

  // --- 2. HUKUM: AKTA KELAHIRAN ---
  {
    id: 2,
    topic: 'Hukum',
    title: "Anak mau sekolah tapi saya cuma nikah siri dan sudah pisah. Bisakah buat Akta Kelahiran?",
    body_text: "Assalamu'alaikum. Saya menikah siri 4 tahun lalu dan sekarang sudah pisah karena suami tidak tanggung jawab. Anak saya mau masuk PAUD tapi diminta Akta Kelahiran. Mantan suami tidak mau bantu urus dan tidak mau mengakui anak. Apakah saya bisa buat akta kelahiran anak hanya dengan nama ibu? Saya takut anak saya tidak bisa sekolah karena kesalahan orang tuanya.",
    author_alias: "Bunga (Samaran)",
    is_anonymous: true,
    likes_count: 410,
    is_liked: false,
    replies_count: 28,
    created_at: "5 jam lalu",
    thread_type: 'PANDUAN',
    moderation_status: 'APPROVED',
    replies: [
      {
        id: 201,
        author_name: "Admin Dukcapil",
        author_role: 'Admin',
        content: "Waalaikumsalam Ibu Bunga. Jawabannya: SANGAT BISA. \n\nNegara menjamin hak sipil setiap anak tanpa memandang status pernikahan orang tuanya. Ibu bisa mengajukan penerbitan Akta Kelahiran dengan frasa 'Anak dari Seorang Ibu'. \n\nLangkah-langkahnya:\n1. Datang ke Kantor Desa/Kelurahan atau UPT Dukcapil.\n2. Minta Formulir F-2.01 (Pelaporan Kelahiran).\n3. Bawa Fotokopi KTP dan KK Ibu.\n4. Surat Keterangan Lahir (dari Bidan/RS/Desa).\n5. Isi SPTJM (Surat Pernyataan Tanggung Jawab Mutlak) Kebenaran Data Kelahiran sebagai pengganti buku nikah (Form F-2.03).\n6. Dua orang saksi.\n\nProsesnya GRATIS. Jangan lewat calo. Akta ini sah untuk mendaftar sekolah negeri maupun swasta.",
        likes_count: 380,
        created_at: "4 jam lalu",
        is_verified: true,
        is_liked: false,
        sub_comments: [
          { id: 2011, author_name: "Bunga (Samaran)", content: "Alhamdulillah, terima kasih min infonya melegakan sekali.", created_at: "3 jam lalu" },
          { id: 2012, author_name: "Ibu RT 05", content: "Kalau ayahnya mau dimasukin namanya bisa gak min?", created_at: "3 jam lalu" },
          { id: 2013, author_name: "Admin Dukcapil", content: "Untuk mencantumkan nama ayah dalam kasus nikah siri, harus melalui Itsbat Nikah (pengesahan nikah) dulu di Pengadilan Agama, Bu RT. Kalau mendesak sekolah, pakai nama ibu dulu tidak apa-apa, nanti bisa diperbarui setelah itsbat.", created_at: "2 jam lalu" }
        ]
      },
      {
        id: 202,
        author_name: "LBH APIK NTB",
        author_role: 'Ahli Hukum',
        content: "Semangat Ibu Bunga. Hak pendidikan anak adalah prioritas konstitusi. \n\nTambahan strategi: Jika pihak sekolah tetap mempersulit karena status ayah tidak ada, Ibu bisa melapor ke Dinas Pendidikan setempat atau Ombudsman RI Perwakilan NTB. Tidak boleh ada diskriminasi pendidikan.",
        likes_count: 185,
        created_at: "2 jam lalu",
        is_verified: true,
        is_liked: false,
        sub_comments: [
           { id: 2021, author_name: "Bunga (Samaran)", content: "Saya trauma berurusan sama mantan suami mbak LBH, jadi saya urus akta nama ibu saja dulu.", created_at: "1 jam lalu" }
        ]
      },
      {
        id: 203,
        author_name: "Yuni (Single Mom)",
        author_role: 'User',
        content: "Saya juga punya akta 'Anak Seorang Ibu' mbak. Anak saya sekarang sudah SD, lancar jaya, dapat beasiswa PIP juga. Gak ada masalah di sekolah.",
        likes_count: 220,
        created_at: "3 jam lalu",
        is_verified: false,
        is_liked: true,
        sub_comments: []
      }
    ]
  },

  // --- 3. KEKERASAN: KDRT TETANGGA ---
  {
    id: 3,
    topic: 'Kekerasan',
    title: "Tetangga sering teriak histeris dan membanting barang, istrinya sering terlihat lebam tapi diam saja.",
    body_text: "Saya sering dengar keributan di rumah sebelah tiap malam. Istrinya kalau belanja ke warung sering pakai masker atau kacamata hitam, tapi saya lihat ada lebam di tangannya. Saya takut ikut campur tapi kasihan. Apakah saya bisa melapor tanpa ketahuan tetangga saya itu?",
    author_alias: "Saksi Mata",
    is_anonymous: true,
    likes_count: 720,
    is_liked: true,
    replies_count: 32,
    created_at: "1 hari lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
      {
        id: 301,
        author_name: "Asri.ai",
        author_role: 'Asri.ai',
        content: "Halo Saksi Mata. Rasa takutmu wajar, tapi kepedulianmu bisa menyelamatkan nyawa. Dalam UU PKDRT No. 23 Tahun 2004, masyarakat memiliki KEWAJIBAN untuk memberikan pertolongan dan perlindungan.\n\nKamu BISA melapor secara anonim melalui aplikasi ini dengan fitur 'Lapor Teh' sebagai 'Saksi'. Identitasmu akan dienkripsi oleh sistem kami. Tim Satgas Pade.id akan melakukan asesmen risiko terlebih dahulu.",
        likes_count: 500,
        created_at: "23 jam lalu",
        is_verified: true,
        is_liked: false,
        sub_comments: []
      },
      {
        id: 302,
        author_name: "Dian S. (Relawan)",
        author_role: 'User',
        content: "Jangan takut dibilang kepo. KDRT bukan aib, itu kriminal. Tips aman: Rekam suara keributan sebagai bukti (diam-diam). Lapor ke Pak RT atau langsung lewat aplikasi ini. Jangan melabrak sendiri.",
        likes_count: 340,
        created_at: "20 jam lalu",
        is_verified: false,
        is_liked: true,
        sub_comments: [
           { id: 3021, author_name: "Saksi Mata", content: "Makasih tipsnya mbak Dian. Iya RT di sini agak 'masabodoh'.", created_at: "19 jam lalu" }
        ]
      }
    ]
  },

  // --- 4. EKONOMI: PINJOL ---
  {
    id: 4,
    topic: 'Kesetaraan',
    title: "Terjebak Pinjol Ilegal demi beli susu anak, suami tidak tahu. Saya diancam sebar data.",
    body_text: "Tolong saya. Awalnya saya pinjam 1 juta buat beli susu dan bayar listrik. Tapi bunganya gila-gilaan, sekarang tagihan jadi 5 juta. Debt collector ancam sebar foto saya. Saya malu dan takut suami marah besar.",
    author_alias: "Ibu Putus Asa",
    is_anonymous: true,
    likes_count: 650,
    is_liked: false,
    replies_count: 55,
    created_at: "3 jam lalu",
    thread_type: 'PENGALAMAN',
    moderation_status: 'APPROVED',
    replies: [
      {
        id: 401,
        author_name: "Konsultan Keuangan Pade.id",
        author_role: 'Admin',
        content: "Ibu, Tarik napas dalam-dalam. JANGAN lakukan hal nekat. \n\nLangkah DARURAT:\n1. STOP bayar pinjol ilegal. Fatwa hukum dan OJK sudah jelas: Pinjol ilegal tidak sah secara hukum perdata.\n2. Ganti nomor HP sementara, reset HP ke setelan pabrik.\n3. Beritahu kontak darurat bahwa \"Data saya disalahgunakan/dihack\".\n4. Jujur ke suami pelan-pelan di waktu yang tepat. Marah sebentar lebih baik daripada menyimpan bom waktu.",
        likes_count: 420,
        created_at: "2 jam lalu",
        is_verified: true,
        is_liked: false,
        sub_comments: [
           { id: 4011, author_name: "Ibu Putus Asa", content: "Saya takut suami saya ninggalin saya min...", created_at: "1 jam lalu" },
           { id: 4012, author_name: "Konsultan Keuangan Pade.id", content: "Ibu pinjam uang untuk kebutuhan keluarga, bukan foya-foya. Itu tanggung jawab bersama. Kami bisa bantu mediasi.", created_at: "1 jam lalu" }
        ]
      },
      {
        id: 402,
        author_name: "Sarah, S.H. (LBH)",
        author_role: 'Ahli Hukum',
        content: "Ancaman sebar data (Doxing) dan fitnah adalah tindak pidana UU ITE Pasal 27 ayat 3 & 4. Ibu adalah KORBAN, bukan kriminal. Laporkan ke lapor.go.id.",
        likes_count: 310,
        created_at: "2 jam lalu",
        is_verified: true,
        is_liked: true,
        sub_comments: []
      }
    ]
  },

  // --- 5. KESEHATAN: MITOS MAKANAN ---
  {
    id: 5,
    topic: 'Kekerasan', // Broad topic 'Kekerasan' includes psychological/neglect, but culturally health
    title: "Mertua melarang saya makan ikan dan telur saat hamil katanya nanti anak bau amis.",
    body_text: "Saya hamil 5 bulan. Bidan bilang HB saya rendah. Saya disuruh makan protein hewani. Tapi mertua sangat keras adatnya, saya cuma dikasih nasi garam. Bagaimana cara bicara sama mertua?",
    author_alias: "Bumil Galau",
    is_anonymous: true,
    likes_count: 530,
    is_liked: true,
    replies_count: 40,
    created_at: "10 jam lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
      {
        id: 501,
        author_name: "Bidan Desa Ningsih",
        author_role: 'Admin',
        content: "Halo Bumil. Ini masalah serius. Mitos 'pantang makan' ini penyumbang stunting terbesar di NTB. Faktanya: Ibu hamil BUTUH protein ganda. Ajak mertua periksa ke Posyandu biar Bidan yang jelaskan langsung. Kalau mertua masih keras, suami yang harus belikan telur dan suapkan ke ibu.",
        likes_count: 450,
        created_at: "9 jam lalu",
        is_verified: true,
        is_liked: false,
        sub_comments: [
           { id: 5011, author_name: "Bumil Galau", content: "Suami saya takut sama ibunya bu Bidan...", created_at: "8 jam lalu" }
        ]
      },
      {
        id: 502,
        author_name: "Inaq Tuah (Sepuh)",
        author_role: 'Tokoh Adat',
        content: "Neno, jaman laek memang begitu karena ikan susah. Sekarang jaman beda. Adat itu menjaga kehidupan, bukan mematikan janin. Makan saja apa yang disuruh dokter.",
        likes_count: 380,
        created_at: "8 jam lalu",
        is_verified: true,
        is_liked: true,
        sub_comments: []
      }
    ]
  },

  // --- 6. PENGASUHAN: EDUKASI SEKS ---
  {
    id: 6,
    topic: 'Pernikahan Anak',
    title: "Anak saya SD kelas 5 bertanya 'hubungan suami istri' itu apa. Saya kaget dan marah.",
    body_text: "Saya refleks membentak dia 'Hush tabu!'. Sekarang anak saya jadi diam. Bagaimana cara menjelaskan hal sensitif ini ke anak Sasak tanpa melanggar sopan santun?",
    author_alias: "Ibu Khawatir",
    is_anonymous: false,
    likes_count: 340,
    is_liked: false,
    replies_count: 25,
    created_at: "12 jam lalu",
    thread_type: 'PANDUAN',
    moderation_status: 'APPROVED',
    replies: [
      {
        id: 601,
        author_name: "Psikolog Anak (Asri Team)",
        author_role: 'Admin',
        content: "Ibu Khawatir, respon kaget itu manusiawi. Tapi jangan jadikan TABU. Kalau kita tidak jelaskan, dia akan cari tahu ke sumber yang salah. Jelaskan dengan bahasa biologi & agama yang sederhana. Ajarkan konsep 'Sentuhan Boleh & Tidak Boleh'.",
        likes_count: 280,
        created_at: "11 jam lalu",
        is_verified: true,
        is_liked: false,
        sub_comments: []
      }
    ]
  },

  // --- 7. PENDIDIKAN: PEREMPUAN KULIAH ---
  {
    id: 7,
    topic: 'Kesetaraan',
    title: "Tetangga bilang 'Ngapain anak gadis sekolah tinggi, nanti juga ke dapur'.",
    body_text: "Saya sedang berjuang kuliah. Sering lelah dengar cibiran. Apa benar perempuan Sasak tidak boleh lebih pintar dari suami?",
    author_alias: "Mahasiswi Pejuang",
    is_anonymous: true,
    likes_count: 980,
    is_liked: true,
    replies_count: 60,
    created_at: "6 jam lalu",
    thread_type: 'PENGALAMAN',
    moderation_status: 'APPROVED',
    replies: [
      {
        id: 701,
        author_name: "Baiq Diyah Ratu Ganefi",
        author_role: 'Tokoh Adat',
        content: "Adikku sayang, tutup telinga! 'Al-Ummu Madrasatul Ula' (Ibu adalah sekolah pertama). Bagaimana bisa mendidik anak cerdas kalau ibunya tidak berwawasan? Jodoh terbaik adalah yang bangga melihatmu berkembang.",
        likes_count: 850,
        created_at: "5 jam lalu",
        is_verified: true,
        is_liked: true,
        sub_comments: []
      },
      {
        id: 702,
        author_name: "Asri.ai",
        author_role: 'Asri.ai',
        content: "Data menunjukkan: Perempuan berpendidikan tinggi cenderung memiliki anak yang lebih sehat (bebas stunting) dan ekonomi keluarga lebih stabil. Semangat!",
        likes_count: 400,
        created_at: "5 jam lalu",
        is_verified: true,
        is_liked: false,
        sub_comments: []
      }
    ]
  },

  // --- 8. HUKUM: HAK ASUH ANAK (BARU) ---
  {
    id: 8,
    topic: 'Hukum',
    title: "Mantan suami mengambil paksa anak balita saya padahal saya yang menyusui.",
    body_text: "Kami baru cerai talak 1 bulan. Anak saya umur 2 tahun diambil paksa keluarganya saat saya kerja. Katanya anak laki-laki milik keluarga bapak. Saya dilarang ketemu. Secara hukum bagaimana?",
    author_alias: "Ibu Rindu",
    is_anonymous: true,
    likes_count: 560,
    is_liked: false,
    replies_count: 35,
    created_at: "1 hari lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 801,
          author_name: "LBH APIK NTB",
          author_role: "Ahli Hukum",
          content: "Ibu Rindu, dalam Kompilasi Hukum Islam (KHI) Pasal 105, hak asuh (Hadhanah) anak yang belum mumayyiz (belum 12 tahun) JATUH KE TANGAN IBU, kecuali ibu terbukti murtad atau berkelakuan buruk. Argumen 'anak laki-laki milik bapak' itu budaya patriarki yang sering disalahartikan, bukan hukum negara/agama yang baku untuk balita. Anda bisa ajukan gugatan Hak Asuh Anak ke Pengadilan Agama. Bantuan hukum gratis tersedia.",
          likes_count: 420,
          created_at: "20 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: [
             { id: 8011, author_name: "Ibu Rindu", content: "Tapi saya tidak punya uang untuk bayar pengacara bu...", created_at: "19 jam lalu" },
             { id: 8012, author_name: "LBH APIK NTB", content: "Datang ke Posbakum di Pengadilan Agama setempat, itu gratis (Prodeo) untuk warga tidak mampu. Bawa Surat Keterangan Tidak Mampu (SKTM) dari desa.", created_at: "18 jam lalu" }
          ]
       },
       {
          id: 802,
          author_name: "Baiq S.",
          author_role: "User",
          content: "Sama nasib kita mbak. Dulu saya nekat datang bawa polisi dan surat putusan pengadilan. Mereka langsung kicep. Jangan takut mbak, hukum berpihak sama ibu menyusui.",
          likes_count: 230,
          created_at: "15 jam lalu",
          is_verified: false,
          is_liked: false,
          sub_comments: []
       }
    ]
  },

  // --- 9. KESEHATAN: TRADISI ASAP (BARU) ---
  {
    id: 9,
    topic: 'Kekerasan', // Contextual health harmful practice
    title: "Dipaksa 'Beroang' / 'Betunuk' (Diasapi panas) setelah melahirkan sampai pingsan.",
    body_text: "Baru 3 hari melahirkan, ibu saya memaksa saya tidur di atas bara api (tradisi Beroang) biar darah kotor keluar katanya. Saya sesak napas dan kepanasan sampai hampir pingsan, bayi saya juga batuk-batuk kena asap. Kalau menolak dibilang anak durhaka. Bahaya nggak sih ini?",
    author_alias: "Ibu Muda Sasak",
    is_anonymous: true,
    likes_count: 670,
    is_liked: true,
    replies_count: 50,
    created_at: "8 jam lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 901,
          author_name: "Dr. Lale Sp.OG",
          author_role: "Ahli Hukum", // Changed role technically implies Expert
          content: "Tolong HENTIKAN segera! Tradisi ini sangat berbahaya secara medis. Panas berlebih bisa menyebabkan dehidrasi berat dan pendarahan hebat (vasodilatasi). Asapnya bisa menyebabkan ISPA (Infeksi Saluran Napas) pada bayi baru lahir yang paru-parunya masih lemah. Banyak kasus kematian ibu/bayi di Lombok karena tradisi ini. Darah nifas akan keluar alami tanpa perlu dipanggang.",
          likes_count: 550,
          created_at: "7 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: [
             { id: 9011, author_name: "Ibu Muda Sasak", content: "Dokter, tolong bicara sama ibu saya... Saya takut.", created_at: "6 jam lalu" }
          ]
       },
       {
          id: 902,
          author_name: "Inaq Desa",
          author_role: "User",
          content: "Aduh ngeri. Dulu saya iya-iya aja, akibatnya jahitan operasi saya infeksi karena lembab dan panas. Bilang aja dokternya marah besar bu.",
          likes_count: 120,
          created_at: "5 jam lalu",
          is_verified: false,
          is_liked: false,
          sub_comments: []
       }
    ]
  },

  // --- 10. EKONOMI: TKW (BARU) ---
  {
    id: 10,
    topic: 'Kesetaraan',
    title: "Suami suruh saya jadi TKW ke Arab, tapi dia di rumah tidak kerja.",
    body_text: "Utang kami banyak karena judi suami. Sekarang dia paksa saya daftar jadi TKW ilegal lewat calo biar cepat berangkat. Katanya 'berbakti sama suami'. Saya takut tidak bisa pulang.",
    author_alias: "Istri Tersakiti",
    is_anonymous: true,
    likes_count: 880,
    is_liked: false,
    replies_count: 65,
    created_at: "4 jam lalu",
    thread_type: 'PENGALAMAN',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1001,
          author_name: "Admin BP2MI",
          author_role: "Admin",
          content: "Ibu, JANGAN PERGI LEWAT JALUR ILEGAL/UNPROCEDURAL. Risiko perdagangan manusia, penyiksaan, dan gaji tidak dibayar sangat tinggi. Arab Saudi saat ini masih moratorium untuk sektor PRT jalur perseorangan. Jika suami memaksa ibu bekerja untuk bayar utang judinya, itu sudah masuk Kekerasan Ekonomi dan Penelantaran. Ibu berhak menolak.",
          likes_count: 600,
          created_at: "3 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: [
             { id: 10011, author_name: "Mantan TKW", content: "Dengerin admin bu! Saya 10 tahun gak bisa pulang, gaji ditahan majikan. Suami di sini malah nikah lagi pakai uang kiriman saya.", created_at: "2 jam lalu" }
          ]
       },
       {
          id: 1002,
          author_name: "Tuan Guru Bajang",
          author_role: "Tokoh Adat",
          content: "Kewajiban nafkah itu mutlak pada suami. Memaksa istri bekerja apalagi ke tempat berbahaya itu dosa besar. Berbakti tidak boleh dalam hal yang membahayakan nyawa (Laa thaa'ata li makhluqin fii ma'siyatil Khaliq).",
          likes_count: 450,
          created_at: "2 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: []
       }
    ]
  },

  // --- 11. AGAMA: POLIGAMI (BARU) ---
  {
    id: 11,
    topic: 'Agama',
    title: "Suami nikah lagi diam-diam, bilangnya 'Sunnah Rasul'.",
    body_text: "Saya baru tahu suami menikah lagi siri dengan janda sebelah desa. Saat saya marah, dia bilang ini Sunnah dan saya istri durhaka kalau melarang. Hati saya hancur. Apa benar Islam semudah itu membolehkan poligami tanpa izin istri pertama?",
    author_alias: "Hati Retak",
    is_anonymous: true,
    likes_count: 760,
    is_liked: false,
    replies_count: 80,
    created_at: "12 jam lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1101,
          author_name: "Ustazah Lombok",
          author_role: "Tokoh Adat",
          content: "Poligami itu pintu darurat, bukan pintu gerbang yang dibuka sembarangan. Syarat utamanya ADIL, dan Allah berfirman 'Kamu sekali-kali tidak akan dapat berlaku adil' (QS An-Nisa: 129). Rasulullah SAW tidak pernah mempoligami Khadijah RA semasa hidupnya. Dan beliau marah ketika Ali bin Abi Thalib ingin memadu Fatimah RA. Jika dilakukan diam-diam dan menyakiti, itu menjauh dari Sunnah akhlak Rasul.",
          likes_count: 680,
          created_at: "10 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: [
             { id: 11011, author_name: "Hati Retak", content: "Terima kasih Ustazah. Saya merasa divalidasi.", created_at: "9 jam lalu" }
          ]
       },
       {
          id: 1102,
          author_name: "Sarah, S.H.",
          author_role: "Ahli Hukum",
          content: "Secara hukum negara (UU Perkawinan), poligami TANPA IZIN PENGADILAN dan persetujuan istri adalah TIDAK SAH dan bisa dipidana (Pasal 279 KUHP) jika memalsukan status. Nikah sirinya tidak diakui negara, istri kedua tidak punya hak hukum.",
          likes_count: 400,
          created_at: "9 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: []
       },
       {
          id: 1103,
          author_name: "Mas Jomblo",
          author_role: "User",
          content: "Waduh, yang satu aja belum dapet ini udah nambah. Sabar bu.",
          likes_count: 50,
          created_at: "5 jam lalu",
          is_verified: false,
          is_liked: false,
          sub_comments: []
       }
    ]
  },

  // --- 12. ADAT: NYONGKOLAN (BARU) ---
  {
    id: 12,
    topic: 'Adat',
    title: "Nyongkolan pakai Kecimol/DJ joget erotis dan mabuk-mabukan, risih melihatnya.",
    body_text: "Sebagai warga Sasak saya malu. Iring-iringan pengantin (Nyongkolan) yang sakral malah jadi ajang joget erotis di jalanan macet, pemudanya mabuk tuak. Kalau ditegur malah galak. Apakah ini budaya kita?",
    author_alias: "Warga Prihatin",
    is_anonymous: false,
    likes_count: 1200,
    is_liked: true,
    replies_count: 105,
    created_at: "2 hari lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1201,
          author_name: "Majelis Adat Sasak",
          author_role: "Tokoh Adat",
          content: "Itu BUKAN budaya Sasak. Itu degradasi moral. Nyongkolan sejatinya adalah prosesi memperkenalkan pengantin ke masyarakat dengan adab, iringan Gendang Beleq yang gagah, pakaian sopan. Kami dari Majelis Adat sudah mengeluarkan awig-awig melarang Kecimol erotis/DJ masuk kampung adat. Masyarakat berhak membubarkan jika melanggar etika sopan santun.",
          likes_count: 950,
          created_at: "1 hari lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: [
             { id: 12011, author_name: "Pemuda Hijrah", content: "Setuju! Kembalikan marwah Gendang Beleq.", created_at: "20 jam lalu" },
             { id: 12012, author_name: "Anak Gaul", content: "Tapi kan hiburan pak, biar gak sepi.", created_at: "10 jam lalu" },
             { id: 12013, author_name: "Majelis Adat Sasak", content: "Hiburan boleh, tapi jangan erotis dan mabuk di jalan umum. Itu mengganggu ketertiban.", created_at: "9 jam lalu" }
          ]
       },
       {
          id: 1202,
          author_name: "Ibu Guru SD",
          author_role: "User",
          content: "Anak murid saya jadi ikut-ikutan joget pargoy gara-gara nonton nyongkolan beginian. Miris.",
          likes_count: 300,
          created_at: "1 hari lalu",
          is_verified: false,
          is_liked: true,
          sub_comments: []
       }
    ]
  },

  // --- 13. PENGASUHAN: MERTUA (BARU) ---
  {
    id: 13,
    topic: 'Kesetaraan',
    title: "Tinggal di Pondok Mertua Indah, pola asuh anak selalu diintervensi.",
    body_text: "Anak saya (1 th) dikasih kopi katanya biar nggak kejang (step). Saya larang, mertua tersinggung bilang 'dulu suami kamu dikasih kopi sehat-sehat aja'. Saya stres berat. Mau pindah rumah belum ada biaya.",
    author_alias: "Mantu Tertekan",
    is_anonymous: true,
    likes_count: 450,
    is_liked: false,
    replies_count: 30,
    created_at: "5 jam lalu",
    thread_type: 'PENGALAMAN',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1301,
          author_name: "Psikolog Keluarga",
          author_role: "Admin",
          content: "Konflik klasik 'Intergenerational Gap'. Mertua menggunakan pengalaman (survival bias), ibu menggunakan ilmu medis. \nTips:\n1. Jangan konfrontasi langsung. Gunakan pihak ketiga (Bidan/Dokter) untuk edukasi.\n2. \"Iya Bu, tapi kata dokter kemarin ususnya belum kuat.\" (Validasi lalu koreksi).\n3. Fokus menabung untuk kontrak rumah sendiri. Kemandirian finansial adalah kunci kemandirian pengasuhan.",
          likes_count: 350,
          created_at: "4 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: []
       },
       {
          id: 1302,
          author_name: "Dokter Anak IDAI",
          author_role: "User",
          content: "Kopi mengandung kafein yang bisa memacu detak jantung bayi berlebihan. Mitos anti-kejang itu SALAH. Justru berbahaya.",
          likes_count: 200,
          created_at: "3 jam lalu",
          is_verified: true,
          is_liked: false,
          sub_comments: []
       }
    ]
  },

  // --- 14. KEKERASAN: EKONOMI (BARU) ---
  {
    id: 14,
    topic: 'Kekerasan',
    title: "ATM gaji saya dipegang suami, saya dijatah sangat sedikit.",
    body_text: "Saya ASN, suami serabutan. Tapi semua gaji saya dia yang pegang. Saya cuma dikasih 500 ribu sebulan untuk bensin dan makan. Kalau minta lebih dimaki-maki. Apakah ini termasuk KDRT?",
    author_alias: "Istri Mandiri",
    is_anonymous: true,
    likes_count: 600,
    is_liked: true,
    replies_count: 42,
    created_at: "1 hari lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1401,
          author_name: "LBH APIK NTB",
          author_role: "Ahli Hukum",
          content: "IYA. Itu adalah KEKERASAN EKONOMI sesuai UU PKDRT No. 23/2004. Membatasi dan memanipulasi akses keuangan istri padahal itu hak istri adalah tindak pidana. Ibu berhak memblokir ATM tersebut dan mengambil alih kendali keuangan ibu. Jika terjadi kekerasan fisik saat ibu mengambil hak ibu, segera lapor.",
          likes_count: 500,
          created_at: "20 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: []
       },
       {
          id: 1402,
          author_name: "Asri.ai",
          author_role: "Asri.ai",
          content: "Ini situasi yang sulit. Mengambil alih kontrol mungkin memicu kemarahan suami. Pastikan ibu punya rencana keamanan (safety plan) jika eskalasi konflik terjadi.",
          likes_count: 300,
          created_at: "20 jam lalu",
          is_verified: true,
          is_liked: false,
          sub_comments: []
       }
    ]
  },

  // --- 15. PERNIKAHAN ANAK: SEKOLAH (BARU) ---
  {
    id: 15,
    topic: 'Pernikahan Anak',
    title: "Teman sebangku saya mau dinikahkan paksa minggu depan, dia nangis terus di kelas.",
    body_text: "Kami baru kelas 2 SMP. Guru-guru sepertinya tahu tapi diam saja, malah bilang 'semoga samawa'. Saya mau lapor tapi takut. Teman saya ini pintar sekali.",
    author_alias: "Sahabat Sejati",
    is_anonymous: true,
    likes_count: 900,
    is_liked: true,
    replies_count: 60,
    created_at: "6 jam lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1501,
          author_name: "Admin DP3AP2KB",
          author_role: "Admin",
          content: "Dek, kamu pahlawan. Segera lapor lewat tombol DARURAT di aplikasi ini atau DM kami nama sekolah dan nama temanmu. Kami akan turunkan tim UPTD PPA untuk mediasi ke sekolah dan orang tuanya. Sekolah DILARANG mengeluarkan siswa yang menikah dini, justru harus mencegahnya. Identitasmu kami rahasiakan.",
          likes_count: 800,
          created_at: "5 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: [
             { id: 15011, author_name: "Sahabat Sejati", content: "Baik min, saya kirim datanya sekarang.", created_at: "5 jam lalu" }
          ]
       },
       {
          id: 1502,
          author_name: "Guru BK Peduli",
          author_role: "User",
          content: "Sedih bacanya. Harusnya sekolah jadi benteng terakhir.",
          likes_count: 200,
          created_at: "4 jam lalu",
          is_verified: false,
          is_liked: false,
          sub_comments: []
       }
    ]
  },

  // --- 16. KESETARAAN: BEBAN GANDA (BARU) ---
  {
    id: 16,
    topic: 'Kesetaraan',
    title: "Suami pulang kerja main HP, saya pulang kerja masih nyuci, masak, urus anak.",
    body_text: "Kami sama-sama kerja full time. Tapi di rumah, beban domestik 100% di saya. Kalau saya minta tolong, dia bilang 'itu kodrat wanita'. Saya capek fisik mental.",
    author_alias: "Istri Lelah",
    is_anonymous: true,
    likes_count: 620,
    is_liked: false,
    replies_count: 45,
    created_at: "10 jam lalu",
    thread_type: 'PENGALAMAN',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1601,
          author_name: "Konselor Pernikahan",
          author_role: "Admin",
          content: "Kodrat wanita itu hanya: Menstruasi, Hamil, Melahirkan, Menyusui. Selebihnya (masak, nyuci, ngepel) adalah KETERAMPILAN HIDUP yang tidak punya jenis kelamin. Rasulullah SAW pun menjahit bajunya sendiri. Komunikasikan pembagian tugas saat suasana tenang, bukan saat emosi.",
          likes_count: 500,
          created_at: "9 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: []
       },
       {
          id: 1602,
          author_name: "Bapak Rumah Tangga",
          author_role: "User",
          content: "Saya bantu istri bukan karena takut istri, tapi sadar diri. Anak juga anak saya, rumah juga rumah saya. Semangat bu, pelan-pelan ajak suami.",
          likes_count: 300,
          created_at: "8 jam lalu",
          is_verified: false,
          is_liked: true,
          sub_comments: []
       }
    ]
  },

  // --- 17. LAINNYA: JUDI ONLINE (BARU) ---
  {
    id: 17,
    topic: 'Lainnya',
    title: "Anak bujang saya (SMA) kecanduan Slot Judi Online sampai mencuri emas saya.",
    body_text: "Awalnya minta uang kuota terus, lama-lama cincin saya hilang. Ternyata digadaikan buat depo slot. Saya marahi malah ngamuk pecahkan kaca. Harus lapor kemana?",
    author_alias: "Ibu Menangis",
    is_anonymous: true,
    likes_count: 550,
    is_liked: false,
    replies_count: 40,
    created_at: "3 jam lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1701,
          author_name: "Siber Polri",
          author_role: "Admin",
          content: "Judi Online adalah candu yang merusak dopamin otak seperti narkoba. \n1. Amankan aset berharga ibu.\n2. Bawa anak ke Psikolog Klinis/Psikiater untuk rehabilitasi adiksi (bisa pakai BPJS di RSJ Mutiara Sukma).\n3. Lapor polisi adalah opsi terakhir jika ancaman fisik membahayakan nyawa ibu.",
          likes_count: 450,
          created_at: "2 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: []
       },
       {
          id: 1702,
          author_name: "Asri.ai",
          author_role: "Asri.ai",
          content: "Adiksi judi mengubah struktur otak remaja. Dia butuh bantuan profesional, bukan hanya dimarahi. RSJ di Mataram punya poli khusus adiksi.",
          likes_count: 200,
          created_at: "2 jam lalu",
          is_verified: true,
          is_liked: false,
          sub_comments: []
       }
    ]
  },

  // --- 18. KESEHATAN: KB (BARU) ---
  {
    id: 18,
    topic: 'Kesehatan',
    title: "Suami melarang KB katanya 'Banyak Anak Banyak Rezeki', padahal ekonomi kami sulit.",
    body_text: "Anak sudah 4, jaraknya dekat-dekat. Saya capek dan ekonomi pas-pasan. Tapi suami buang pil KB saya. Dia bilang rezeki sudah ada yang atur.",
    author_alias: "Ibu Lelah",
    is_anonymous: true,
    likes_count: 480,
    is_liked: true,
    replies_count: 35,
    created_at: "1 hari lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1801,
          author_name: "Bidan Desa Ningsih",
          author_role: "Admin",
          content: "Ibu bisa pasang KB Implan (Susuk) atau IUD (Spiral) yang tidak bisa dibuang suami. Datang saja ke Puskesmas, kami bantu pasang gratis dan rahasia demi kesehatan ibu. Jarak kehamilan terlalu dekat berisiko pendarahan dan kematian ibu.",
          likes_count: 400,
          created_at: "20 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: []
       },
       {
          id: 1802,
          author_name: "Ustadz Hidayat",
          author_role: "Tokoh Adat",
          content: "'Rezeki diatur' bukan berarti kita pasrah tanpa rencana. Islam mengajarkan keturunan yang 'Kuat' (QS An-Nisa: 9), bukan sekadar banyak tapi lemah/terlantar. KB untuk mengatur jarak (Tanzim an-Nasl) itu BOLEH dalam Islam.",
          likes_count: 350,
          created_at: "18 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: []
       }
    ]
  },

  // --- 19. ADAT: BELAYAT (BARU) ---
  {
    id: 19,
    topic: 'Adat',
    title: "Tradisi 'Nempul' / Uang Duka yang dipatok nominalnya memberatkan warga miskin.",
    body_text: "Di desa saya, kalau ada yang meninggal, setiap KK wajib setor beras sekian kg dan uang sekian ratus ribu. Bagi kami yang buruh tani ini sangat berat. Kalau nggak bayar, nanti dikucilkan. Bukankah sedekah itu seikhlasnya?",
    author_alias: "Warga Kecil",
    is_anonymous: true,
    likes_count: 600,
    is_liked: false,
    replies_count: 55,
    created_at: "2 hari lalu",
    thread_type: 'DISKUSI',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 1901,
          author_name: "H. Lalu Wirmaja",
          author_role: "Tokoh Adat",
          content: "Ini praktik yang harus diluruskan. 'Banjar' (Gotong royong) tujuannya meringankan beban keluarga duka, bukan membebani tetangga. Jika sudah dipatok nominal dan ada sanksi sosial, itu bukan adat lagi, tapi pungutan liar berkedok adat. Laporkan ke Majelis Adat Kecamatan agar awig-awig desa direvisi.",
          likes_count: 500,
          created_at: "1 hari lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: []
       }
    ]
  },

  // --- 20. PSIKOLOGI: POSTPARTUM (BARU) ---
  {
    id: 20,
    topic: 'Kekerasan', // Contextually mental health neglect
    title: "Saya sering menangis tanpa sebab dan ingin menyakiti bayi saya. Keluarga bilang saya kurang iman.",
    body_text: "Sejak melahirkan sebulan lalu, saya merasa hampa. Kadang ada bisikan suruh lempar bayi. Saya cerita ke suami, dia malah suruh ngaji dan ruqyah katanya saya ditempel Jin. Saya butuh bantuan medis, bukan dibilang gila.",
    author_alias: "Ibu Depresi",
    is_anonymous: true,
    likes_count: 850,
    is_liked: true,
    replies_count: 70,
    created_at: "4 jam lalu",
    thread_type: 'PENGALAMAN',
    moderation_status: 'APPROVED',
    replies: [
       {
          id: 2001,
          author_name: "Psikolog Klinis RSJ",
          author_role: "Admin",
          content: "Ibu, itu adalah gejala POSTPARTUM DEPRESSION atau bahkan POSTPARTUM PSYCHOSIS. Ini penyakit medis karena hormon, BUKAN gangguan jin atau kurang iman. \n\nDARURAT: Jangan sendirian dengan bayi. Segera ke IGD RSJ Mutiara Sukma atau Puskesmas terdekat. Ini bisa diobati. Ibu ibu yang baik, ibu hanya sedang sakit.",
          likes_count: 700,
          created_at: "3 jam lalu",
          is_verified: true,
          is_liked: true,
          sub_comments: [
             { id: 20011, author_name: "Ibu Depresi", content: "Terima kasih dok, saya akan coba bujuk suami antar saya.", created_at: "3 jam lalu" }
          ]
       },
       {
          id: 2002,
          author_name: "Asri.ai",
          author_role: "Asri.ai",
          content: "[ALERT] Situasi ini berisiko tinggi. Tolong tekan tombol DARURAT di aplikasi ini jika dorongan menyakiti itu muncul lagi. Kami akan hubungkan dengan konselor.",
          likes_count: 500,
          created_at: "3 jam lalu",
          is_verified: true,
          is_liked: false,
          sub_comments: []
       }
    ]
  }
];
