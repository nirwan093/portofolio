// ============================================================
//   PORTFOLIO DATA — semua konten portofolio ada di sini
//   Edit file ini untuk update konten tanpa ubah komponen
// ============================================================

export const personalInfo = {
  name: "Nirwan Dinata",
  initials: "ND",
  tagline: "Fullstack Developer",
  location: "Sukabumi, Jawa Barat",
  email: "nirwan.dinata093@gmail.com",
  phone: "https://wa.me/6282121485077",
  phoneDisplay: "+62 821-2148-5077",
  contactFormKey: "63975da5-f950-458d-b224-eb6822880be1",
  university: "Telkom University",
  gpa: "3.29",
  maxGpa: "4.00",
  graduationYear: "Sept 2026",
  status: "Open to Work",
  linkedin: "https://www.linkedin.com/in/nirwan-dinata-7291b6335/",
  github: "https://github.com/nirwan093/",
  photo: "/assets/profile.jpg",
  bio: [
    "Saya adalah mahasiswa tingkat akhir Teknik Komputer di Telkom University, Bandung, dengan fokus pada Software Engineering & Cloud Computing. Passion saya ada di pengembangan web dan membangun solusi software yang berdampak nyata.",
    "Dengan pengalaman membangun sistem untuk instansi pemerintahan dan rumah sakit, saya terbiasa bekerja di lingkungan yang menuntut ketelitian, kolaborasi tim, dan kemampuan problem-solving yang kuat.",
    "Di luar coding, saya pernah menjadi atlet esports profesional tingkat nasional (PUBG Mobile), yang mengajarkan saya strategic thinking, kepemimpinan, dan mentalitas juara.",
  ],
};

export const typedPhrases = [
  "Fullstack Developer",
  "Frontend Engineer",
  "Web Developer",
  "Cloud Computing Enthusiast",
  "Problem Solver",
];

export const stats = [
  { label: "Projects", value: 2, suffix: "+" },
  { label: "Years Coding", value: 3, suffix: "+" },
  { label: "GPA", value: 3.29, suffix: "/4.00", decimals: 2 },
];

export const skillCategories = [
  {
    id: "frontend",
    icon: "🎨",
    title: "Frontend Development",
    skills: [
      { name: "HTML5", level: "Advanced", width: 95 },
      { name: "CSS3", level: "Advanced", width: 92 },
      { name: "JavaScript", level: "Advanced", width: 88 },
      { name: "React.js", level: "Advanced", width: 85 },
    ],
  },
  {
    id: "backend",
    icon: "⚙️",
    title: "Backend Development",
    skills: [
      { name: "PHP", level: "Intermediate", width: 70 },
      { name: "Laravel", level: "Intermediate", width: 65 },
      { name: "Python", level: "Basic", width: 50 },
      { name: "MySQL", level: "Basic", width: 55 },
    ],
  },
  {
    id: "tools",
    icon: "🛠️",
    title: "Tools & Others",
    skills: [
      { name: "Figma", level: "Intermediate", width: 70 },
      { name: "Microsoft Office", level: "Advanced", width: 90 },
      { name: "Computer Networking", level: "Intermediate", width: 65 },
      { name: "Canva", level: "Intermediate", width: 72 },
    ],
  },
  {
    id: "softskills",
    icon: "🌟",
    title: "Soft Skills & Languages",
    tags: [
      "🤝 Teamwork",
      "🧠 Problem Solving",
      "⏰ Time Management",
      "💬 Communication",
      "🔄 Adaptability",
      "✔️ Responsibility",
      "🏆 Professionalism",
      "🇮🇩 Indonesian (Native)",
      "🇬🇧 English (Intermediate)",
    ],
  },
];

export const projects = [
  {
    id: "hermina",
    type: "🏥 Healthcare System",
    title: "Patient Journey IGD RS Hermina Pasteur Website",
    role: "Full-Stack Developer",
    description: "",
    certificate: "/assets/hak-cipta-hermina.pdf",
    features: [
      "Membangun sistem informasi berbasis web secara menyeluruh (full-stack) untuk mengoptimalkan alur layanan pasien dan manajemen ketersediaan tempat tidur di Instalasi Gawat Darurat (IGD) RS Hermina Pasteur.",
      "Mengembangkan dashboard monitoring real-time menggunakan React.js sekaligus backend API menggunakan Node.js untuk mengatasi keterlambatan informasi antar bangsal IGD dan rawat inap, sehingga mengurangi penumpukan pasien.",
      "Menyederhanakan proses pelacakan pasien dari triase hingga disposisi rawat inap dengan membuat antarmuka frontend yang responsif dan terintegrasi dengan sinkronisasi data sisi server yang andal.",
    ],
    techStack: ["React.js", "Vite", "Tailwind CSS", "Node.js", "CSR"],
  },
  {
    id: "ewalidata",
    type: "🏛️ Government System",
    title: "Government Data Management System (E-Walidata)",
    role: "Full-Stack Developer",
    description: "",
    features: [
      "Membangun platform web terpusat secara full-stack untuk Dinas Kebudayaan, Kepemudaan, dan Olahraga (DISBUDPORA) guna mendigitalisasi statistik sektoral dan menyederhanakan alur kerja administratif.",
      "Membangun arsitektur backend yang kuat menggunakan Django (Python) sekaligus merancang Executive Dashboard interaktif dengan Vanilla JavaScript, HTML, dan CSS untuk visualisasi data time-series (2017–2025).",
      "Merancang dan mengimplementasikan Sistem Pelacakan Proposal Publik serta fitur disposisi surat digital, mencakup pemodelan database dan integrasi frontend untuk meningkatkan transparansi dan mengurangi waktu pemrosesan manual surat masuk.",
    ],
    techStack: ["Django (Python)", "Vanilla JavaScript", "HTML", "CSS"],
  },
];




export const experiences = [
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
      "Memimpin perencanaan dan pelaksanaan CENTURION 2025, kompetisi bergengsi di bidang Teknik Komputer.",
    items: [
      "Mengelola seluruh jadwal event dan alur logistik untuk atmosfer kompetisi yang dinamis",
      "Memimpin tim staf untuk mengelola berbagai cabang kompetisi, meningkatkan engagement peserta",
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
  period: "Aug 2022 – Sept 2026 (Expected)",
  details: [
    { label: "Focus", value: "Software Engineering & Cloud Computing" },
    { label: "GPA", value: "3.29 / 4.00" },
    { label: "Location", value: "Bandung, Jawa Barat" },
  ],
};
