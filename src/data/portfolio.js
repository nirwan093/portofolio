// ============================================================
//   PORTFOLIO DATA — semua konten portofolio ada di sini
//   Edit file ini untuk update konten tanpa ubah komponen
// ============================================================

export const personalInfo = {
  name: "Nirwan Dinata",
  initials: "ND",
  tagline: "IT Support Specialist | Hardware, Networking & Digital Forensics",
  location: "Sukabumi, West Java",
  email: "nirwan.dinata093@gmail.com",
  phone: "https://wa.me/6282121485077",
  phoneDisplay: "+62 821-2148-5077",
  contactFormKey: "63975da5-f950-458d-b224-eb6822880be1",
  university: "Telkom University",
  gpa: "3.29",
  maxGpa: "4.00",
  graduationYear: "Aug 2026",
  status: "Open to Work",
  linkedin: "https://www.linkedin.com/in/nirwan-dinata-7291b6335/",
  github: "https://github.com/nirwan093/",
  photo: "/assets/profile.jpg",
  bio: [
    "Computer Engineering graduate from Telkom University (GPA 3.29/4.00) specializing in computer hardware, networking, and digital forensics. Hands-on experience troubleshooting systems, supporting end users, and testing and deploying web applications for a government agency and a hospital emergency department.",
    "Combines technical support skills with web development ability to build reliable internal tools. Terbiasa bekerja di lingkungan yang menuntut ketelitian, kolaborasi tim, dan kemampuan problem-solving yang kuat.",
    "Di luar itu, saya pernah menjadi atlet esports profesional tingkat nasional (PUBG Mobile), yang mengajarkan saya strategic thinking, kepemimpinan, dan mentalitas juara.",
  ],
};

export const typedPhrases = [
  "IT Support Specialist",
  "Hardware & Networking",
  "Digital Forensics Enthusiast",
  "Fullstack Web Developer",
  "Problem Solver",
];

export const stats = [
  { label: "Projects", value: 3, suffix: "+" },
  { label: "Years Coding", value: 3, suffix: "+" },
  { label: "GPA", value: 3.29, suffix: "/4.00", decimals: 2 },
];

export const skillCategories = [
  {
    id: "it-support",
    icon: "🖥️",
    title: "IT Support & Hardware",
    skills: [
      { name: "Computer Hardware Support", level: "Intermediate", width: 72 },
      { name: "Hardware Troubleshooting", level: "Intermediate", width: 70 },
      { name: "Computer Systems Fundamentals", level: "Intermediate", width: 68 },
    ],
  },
  {
    id: "networking",
    icon: "🌐",
    title: "Networking & OS",
    skills: [
      { name: "Networking Fundamentals", level: "Intermediate", width: 72 },
      { name: "Network Troubleshooting", level: "Basic", width: 55 },
      { name: "OS Fundamentals", level: "Intermediate", width: 70 },
      { name: "Software Installation & Troubleshooting", level: "Intermediate", width: 68 },
    ],
  },
  {
    id: "digital-forensics",
    icon: "🔍",
    title: "Digital Forensics",
    skills: [
      { name: "Forensics Fundamentals", level: "Intermediate", width: 72 },
      { name: "Autopsy", level: "Intermediate", width: 70 },
      { name: "FTK Imager", level: "Intermediate", width: 70 },
      { name: "NirSoft Live Analysis", level: "Intermediate", width: 68 },
      { name: "DB Browser for SQLite", level: "Basic", width: 55 },
      { name: "DCode / HxD / ExifTool", level: "Basic", width: 52 },
      { name: "Detect AC / HashCalc", level: "Intermediate", width: 65 },
    ],
  },
  {
    id: "webdev",
    icon: "🎨",
    title: "Web & Scripting",
    skills: [
      { name: "HTML & CSS", level: "Advanced", width: 92 },
      { name: "React.js", level: "Advanced", width: 85 },
      { name: "JavaScript", level: "Intermediate", width: 75 },
      { name: "PHP / Laravel", level: "Intermediate", width: 68 },
      { name: "Node.js", level: "Intermediate", width: 65 },
      { name: "Python", level: "Intermediate", width: 65 },
    ],
  },
  {
    id: "database-devops",
    icon: "⚙️",
    title: "Database & DevOps",
    skills: [
      { name: "MySQL", level: "Basic", width: 55 },
      { name: "PostgreSQL", level: "Basic", width: 52 },
      { name: "Supabase", level: "Basic", width: 50 },
      { name: "Git", level: "Intermediate", width: 70 },
      { name: "GitHub Actions / CI/CD", level: "Intermediate", width: 65 },
      { name: "Coolify", level: "Basic", width: 50 },
    ],
  },
  {
    id: "tools-languages",
    icon: "🌟",
    title: "Tools & Languages",
    tags: [
      "📊 Microsoft Office (Advanced)",
      "🎨 Figma (Intermediate)",
      "🖼️ Canva (Intermediate)",
      "🇮🇩 Indonesian (Native)",
      "🇬🇧 English (EPrT 483, CEFR B1)",
      "🤝 Teamwork",
      "🧠 Problem Solving",
      "💬 Communication",
      "🔄 Adaptability",
      "✔️ Responsibility",
    ],
  },
];

export const projects = [
  {
    id: "hermina",
    type: "🏥 Healthcare System",
    title: "Patient Journey IGD RS Hermina Pasteur Website",
    role: "Full-Stack Developer | Registered Copyright Co-creator",
    description: "",
    certificate: "/assets/hak-cipta-hermina.pdf",
    features: [
      "Membangun sistem tracking pasien dan bed availability real-time menggunakan React.js dan Node.js untuk IGD RS Hermina Pasteur, mengurangi rata-rata Length of Stay pasien sebesar 41% (dari ~70 menit hingga ~41 menit) di seluruh 4.000+ kunjungan di unit Padma.",
      "Mengembangkan dashboard monitoring real-time menggunakan React.js sekaligus backend API menggunakan Node.js untuk mengatasi keterlambatan informasi antar bangsal IGD dan rawat inap, sehingga mengurangi penumpukan pasien.",
      "Menyederhanakan proses pelacakan pasien dari triase hingga disposisi rawat inap dengan membuat antarmuka frontend yang responsif dan terintegrasi dengan sinkronisasi data sisi server yang andal. Karya ini telah didaftarkan sebagai Hak Cipta.",
    ],
    techStack: ["React.js", "Vite", "Tailwind CSS", "Node.js", "CSR"],
  },
  {
    id: "ewalidata",
    type: "🏛️ Government System",
    title: "Government Data Management System (E-Walidata)",
    role: "IT & Web Development Intern — DISBUDPORA Kab. Sukabumi",
    description: "",
    features: [
      "Membangun platform web terpusat secara full-stack untuk Dinas Kebudayaan, Kepemudaan, dan Olahraga (DISBUDPORA) guna mendigitalisasi statistik sektoral dan menyederhanakan alur kerja administratif.",
      "Membangun arsitektur backend yang kuat menggunakan Django (Python) sekaligus merancang Executive Dashboard interaktif dengan Vanilla JavaScript, HTML, dan CSS untuk visualisasi data time-series (2017–2025).",
      "Berkoordinasi dengan kantor IT dinas (DISKOMINFOSAN), menjalankan QA testing, dan melakukan follow-up bug reporting. Load testing menunjukkan 50 pengguna concurrent dengan median response time 140 ms.",
    ],
    techStack: ["Django (Python)", "Vanilla JavaScript", "HTML", "CSS"],
  },
  {
    id: "etiket",
    type: "🏥 Healthcare IT System",
    title: "Sistem E-Tiket Pelayanan & Pengembangan IT",
    role: "Fullstack Web Developer - RS UIN Syarif Hidayatullah Jakarta",
    description: "",
    features: [
      "Membangun aplikasi web helpdesk dan manajemen proyek pengembangan IT untuk pegawai serta tim IT rumah sakit guna memusatkan pelaporan gangguan, distribusi tugas, koordinasi penanganan, dan pemantauan jadwal pengembangan aplikasi.",
      "Mengembangkan arsitektur full-stack React, Express, MySQL/MariaDB, dan Socket.IO dengan autentikasi JWT berbasis peran, live chat, auto-assignment tiket, notifikasi web push, analitik Recharts, timeline Gantt, ekspor Excel, serta integrasi data SIMRS dan E-KIN.",
      "Merancang alur cetak Berita Acara bertanda tangan digital, Surat Rekomendasi hardware, dan alur QC pengembangan, dilengkapi pengamanan HTTP Helmet, rate limiting, automated testing, serta pipeline CI/CD GitHub Actions ke PM2.",
    ],
    techStack: ["React", "Node.js", "Express", "MySQL / MariaDB", "Socket.IO"],
  },
  {
    id: "rsuin-itam",
    type: "🏥 Healthcare System",
    title: "RS UIN IT Assets Management (RSUIN ITAM)",
    role: "Fullstack Web Developer - RS UIN Syarif Hidayatullah Jakarta",
    description: "",
    features: [
      "Membangun aplikasi web manajemen aset IT terpusat bagi tim IT RS UIN Syarif Hidayatullah Jakarta untuk mendata PC, printer, dan stok sparepart beserta lokasi aktual ruangan, mutasi, serta riwayat perawatan.",
      "Mengembangkan arsitektur full-stack React, Express, dan MySQL dengan integrasi WebSocket MeshCentral, update real-time SSE, transaksi database atomik, autentikasi cookie HttpOnly, visualisasi dashboard Recharts, cetak label QR, serta impor-ekspor Excel.",
      "Menyederhanakan pencatatan mutasi massal, deteksi perubahan hardware otomatis, dan kontrol stok sparepart melalui antarmuka responsif, didukung automated testing API dan unit serta pipeline CI/CD GitHub Actions.",
    ],
    techStack: ["React", "Node.js", "Express", "MySQL", "Tailwind CSS"],
  },
  {
    id: "portal-rsuin",
    type: "🏥 Healthcare Portal",
    title: "Portal Terpadu Website Internal RS UIN Syarif Hidayatullah Jakarta",
    role: "Fullstack Web Developer - RS UIN Syarif Hidayatullah Jakarta",
    description: "",
    features: [
      "Membangun portal direktori website internal tanpa login untuk pegawai RS UIN Syarif Hidayatullah Jakarta guna memusatkan akses layanan klinis, operasional IT, serta manajemen dan mutu dalam satu halaman.",
      "Mengembangkan arsitektur tanpa database dengan Go, Gin, dan go:embed sebagai single binary yang memuat ulang konfigurasi JSON eksternal secara thread-safe, dilengkapi background health-check paralel serta antarmuka React, Vite, dan Tailwind CSS.",
      "Merancang pencarian instan ber-shortcut keyboard, fitur favorit berbasis localStorage, pustaka ikon SVG duotone custom, pengumuman dinamis, serta unit test Go untuk validasi hot-reload, REST API read-only, health-check, dan SPA routing.",
    ],
    techStack: ["Go", "Gin", "React", "Tailwind CSS", "Vite"],
  },
  {
    id: "swd",
    type: "🚗 Automotive Operations",
    title: "SWD (Speed Wash Detailing) - Sistem Operasional Salon & Cuci Mobil",
    role: "Fullstack Web Developer - Permintaan Klien",
    description: "",
    features: [
      "Membangun aplikasi web mobile-first untuk operasional salon dan cuci mobil SWD (Speed Wash Detailing) guna mencatat antrean pengerjaan, dokumentasi foto Before/After, serta melacak riwayat layanan kendaraan berdasarkan nomor polisi.",
      "Mengembangkan REST API Go (Gin, GORM, MySQL/MariaDB) dan antarmuka React dengan Tailwind CSS, mencakup RBAC Superadmin/User, autentikasi JWT HttpOnly cookie, proteksi CSRF, validasi upload gambar, serta export riwayat Excel.",
      "Menyederhanakan pencatatan workshop lewat input NOPOL tiga kolom, kompresi foto kamera di browser, dan filter riwayat, dilengkapi unit test backend Go serta deployment otomatis dengan GitHub Actions dan Caddy.",
    ],
    techStack: ["Go (Gin)", "React", "Tailwind CSS", "MySQL", "GitHub Actions"],
  },
];

export const forensicsCourse = {
  title: "Digital Forensics Coursework",
  institution: "Telkom University",
  grade: "A (97.30/100)",
  period: "Jan 2026",
  highlights: [
    "Melakukan akuisisi logical (AD1) dan physical (E01) menggunakan FTK Imager di balik write protector USB, diverifikasi dengan MD5/SHA1 hash pada 3 investigasi kasus (browser activity, insider data, sales fraud).",
    "Menganalisis disk image di Autopsy untuk memulihkan file yang terhapus, mengidentifikasi data stream alternatif (Zone.Identifier), metadata file, extension mismatch, dan password-protected document; merekonstruksi aktivitas dari Chrome SQLite history dan Recycle Bin artifacts.",
    "Melakukan live analysis menggunakan NirSoft dan system tools untuk membangun user activity timelines (Prefetch, Registry, USB history, ShellBags, browser history, network adapters); memverifikasi tipe file menggunakan hex signature.",
  ],
};

export const experiences = [
  {
    id: "disbudpora",
    role: "IT & Web Development Intern",
    period: "Jun 2025 – Aug 2025",
    org: "🏛️ DISBUDPORA Kab. Sukabumi — E-Walidata",
    description:
      "Magang sebagai IT & Web Developer di Dinas Kebudayaan, Kepemudaan, dan Olahraga Kabupaten Sukabumi.",
    items: [
      "Mengembangkan platform web terpusat (Django, JavaScript) untuk mendigitalisasi statistik sektoral dan mengelola surat masuk/proposal untuk Dinas Kebudayaan, Pemuda, dan Olahraga.",
      "Berkoordinasi dengan kantor IT dinas (DISKOMINFOSAN), menjalankan QA testing pada sistem yang di-deploy, dan melakukan follow-up bug reporting hingga sistem siap digunakan.",
      "Melatih pengguna akhir dalam menggunakan sistem; load testing menunjukkan 50 pengguna concurrent dengan median response time 140 ms.",
    ],
    achievements: [],
  },
  {
    id: "hermina-intern",
    role: "Full-Stack Developer (Registered Copyright Co-creator)",
    period: "2025",
    org: "🏥 RS Hermina Pasteur — Patient Journey IGD System",
    description:
      "Membangun sistem tracking pasien dan manajemen ketersediaan tempat tidur real-time untuk IGD RS Hermina Pasteur.",
    items: [
      "Membangun sistem tracking pasien dan bed availability real-time menggunakan React.js dan Node.js untuk IGD RS Hermina Pasteur.",
      "Mengurangi rata-rata Length of Stay pasien sebesar 41% (dari ~70 menit hingga ~41 menit) di seluruh 4.000+ kunjungan di unit Padma.",
      "Karya ini telah didaftarkan sebagai Hak Cipta (Copyright Co-creator).",
    ],
    achievements: [],
  },
  {
    id: "hmtk",
    role: "Internal Relations Staff",
    period: "2024 – 2025",
    org: "🏫 Computer Engineering Student Association (HMTK) — Aksata Cabinet",
    description:
      "Berperan sebagai liaison utama untuk mempererat komunikasi internal dan memperkuat hubungan antar mahasiswa di jurusan Teknik Komputer.",
    items: [],
    achievements: [],
  },
  {
    id: "centurion",
    role: "Head of Event Division",
    period: "2025",
    org: "🏆 CENTURION 2025 — Event Organizer & Vigour Competition",
    description:
      "Memimpin tim dalam merencanakan dan mengelola jadwal serta logistik event kompetisi Teknik Komputer untuk ~500 mahasiswa aktif di 4 angkatan (28 kelas).",
    items: [
      "Memimpin tim staf dalam mengelola berbagai cabang kompetisi untuk ~500 mahasiswa aktif di 4 angkatan (28 kelas)",
      "Mengkoordinasikan seluruh jadwal event dan alur logistik untuk atmosfer kompetisi yang dinamis",
    ],
    achievements: [],
  },
  {
    id: "esports",
    role: "Professional Esports Athlete",
    period: "2022 – 2024",
    org: "🎮 PUBG Mobile — National Level Competitor",
    description:
      "Berkompetisi secara profesional di turnamen nasional level tinggi, mendemonstrasikan strategic thinking, quick decision-making, dan komunikasi tim.",
    items: [],
    achievements: [
      "🥇 Piala Presiden Esports 2022",
      "🏅 PMNC 2022 – National Finalist",
      "🥈 Campus Championship 2023, 2024, 2025",
      "🏆 Piala Gubernur Jabar 2021, 2023",
      "🎖️ Piala Bupati Bekasi 2023",
    ],
  },
];

export const education = {
  icon: "🎓",
  university: "Telkom University",
  degree: "Bachelor of Computer Engineering",
  period: "Jul 2022 – Aug 2026",
  details: [
    { label: "Focus", value: "Digital Forensics, Computer Hardware & Networking" },
    { label: "GPA", value: "3.29 / 4.00" },
    { label: "Location", value: "Bandung, Jawa Barat" },
  ],
};
