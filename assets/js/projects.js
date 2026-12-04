/* =====================================================================
   KONTEN WEBSITE — ubah di sini tanpa menyentuh HTML/JS logika.
   ===================================================================== */

window.PORTFOLIO = {
  /* ---------- Profil ---------- */
  profile: {
    name: "Alim Afandi",
    headline:
      "Informatics Engineering Graduate | Web Developer & IT Enthusiast",
    location: "Purbalingga, Jawa Tengah, Indonesia",
    photo: "assets/images/profile.jpg",
    cv: "assets/documents/cv-alim-afandi.pdf",
    summary:
      "Lulusan S1 Teknik Informatika Universitas Perwira Purbalingga dengan " +
      "ketertarikan pada pengembangan aplikasi web, teknologi informasi, dan " +
      "jaringan komputer. Berpengalaman membangun aplikasi dengan Laravel, " +
      "Vue.js, dan MySQL.",
  },

  /* ---------- Social / Contact ----------
     Isi href dengan URL asli. Kosongkan ("") jika belum siap — tautan
     otomatis dinonaktifkan (tidak menjadi broken link). */
  contacts: [
    { key: "email", label: "Email", value: "alamat@email.com", href: "" },
    { key: "whatsapp", label: "WhatsApp", value: "+62 ...", href: "" },
    { key: "linkedin", label: "LinkedIn", value: "/in/username", href: "" },
    { key: "github", label: "GitHub", value: "@username", href: "" },
  ],

  /* ---------- Skills ---------- */
  skills: [
    {
      group: "Web Development",
      items: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "Vue.js"],
    },
    { group: "Database", items: ["MySQL"] },
    { group: "Mobile", items: ["Flutter", "Capacitor.js"] },
    { group: "Networking", items: ["LAN", "IP Addressing", "Troubleshooting"] },
    { group: "Tools", items: ["Git", "GitHub", "VS Code", "Android Studio"] },
    { group: "Office", items: ["Excel", "Word", "PowerPoint"] },
    { group: "Cloud", items: ["AWS Fundamentals"] },
  ],

  /* ---------- Projects ----------
     Tambahkan proyek baru = tambahkan objek di array ini.
     - github / demo: kosongkan ("") jika tidak ada. */
  projects: [
    {
      id: "attendance-face-gps",
      title: "Student Attendance System Using Face Recognition and GPS",
      category: "Web & Mobile",
      year: "2025",
      thumb: "assets/images/project-1.jpg",
      description:
        "Aplikasi presensi mahasiswa berbasis Android dan web yang " +
        "menggabungkan Face Recognition, Liveness Detection, dan GPS " +
        "Geofencing untuk meningkatkan akurasi dan keamanan presensi.",
      tech: [
        "Laravel 12",
        "Vue.js",
        "MySQL",
        "Filament 4",
        "Capacitor.js",
        "Face-api.js",
        "MediaPipe Face Mesh",
        "Leaflet",
      ],
      detail: {
        problem:
          "Presensi manual rentan titip absen dan tidak memiliki bukti lokasi " +
          "kehadiran yang dapat diverifikasi.",
        solution:
          "Menggabungkan verifikasi wajah, liveness detection, dan validasi " +
          "geofencing lokasi kampus sehingga presensi hanya sah jika wajah " +
          "cocok dan pengguna berada di area yang ditentukan.",
        process:
          "Analisis kebutuhan, perancangan arsitektur (Laravel API + Vue SPA + " +
          "Capacitor wrapper), implementasi pipeline wajah (face-api.js + " +
          "MediaPipe), integrasi Leaflet dan geofence, lalu pengujian skenario.",
        outcome:
          "Presensi tervalidasi ganda (identitas + lokasi) dengan dashboard " +
          "admin untuk pemantauan dan pengelolaan data.",
      },
      github: "",
      demo: "",
    },
    {
      id: "admin-dashboard",
      title: "Admin Dashboard",
      category: "Web",
      year: "2025",
      thumb: "assets/images/project-2.jpg",
      description:
        "Dashboard administrasi untuk pengelolaan data dan aktivitas sistem " +
        "presensi mahasiswa.",
      tech: ["Laravel", "Filament", "MySQL"],
      detail: {
        problem: "Pengelolaan data presensi membutuhkan antarmuka terpusat.",
        solution:
          "Panel admin berbasis Filament untuk CRUD data, pemantauan aktivitas, dan pengelolaan rekaman presensi.",
        process:
          "Perancangan skema data, konfigurasi resource Filament, pengujian alur admin.",
        outcome: "Panel admin terpadu untuk operasional sistem presensi.",
      },
      github: "",
      demo: "",
    },

    {
      id: "it-helpdesk-system",
      title: "IT Helpdesk Ticket Management System",
      category: "Web Application",
      year: "2026",
      thumb: "assets/images/project-3.png",
      description:
        "Aplikasi web simulasi layanan helpdesk internal untuk " +
        "mencatat, memantau, dan mengelola laporan permasalahan " +
        "IT perusahaan mulai dari pelaporan hingga penyelesaian tiket.",
      tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "LocalStorage"],
      detail: {
        problem:
          "Proses pelaporan dan pemantauan kendala IT membutuhkan " +
          "sistem terpusat agar setiap masalah dapat dicatat dan ditangani secara terstruktur.",

        solution:
          "Mengembangkan aplikasi IT Helpdesk untuk mengelola tiket " +
          "laporan, menentukan prioritas, menetapkan teknisi, dan memantau status penyelesaian.",

        process:
          "Merancang dashboard statistik, membuat formulir tiket, " +
          "mengimplementasikan pencarian dan filter, mengelola status " +
          "serta penugasan teknisi, dan menyediakan riwayat penanganan tiket.",

        outcome:
          "Menghasilkan aplikasi simulasi helpdesk interaktif yang " +
          "mendukung pengelolaan laporan IT, pemantauan progres, " +
          "dan dokumentasi riwayat penyelesaian masalah.",
      },
      github: "",
      demo: "https://it-helpdesk-neon.vercel.app",
    },

    {
      id: "netops-troubleshooter",
      title: "NetOps Troubleshooter & RCA Simulator",
      category: "Networking",
      year: "2026",
      thumb: "assets/images/project-4.png",
      description:
        "Simulator troubleshooting jaringan interaktif untuk " +
        "mempelajari proses identifikasi gangguan, analisis konektivitas, " +
        "dan penyusunan dokumentasi penyelesaian masalah IT.",

      tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "SVG"],

      detail: {
        problem:
          "Proses troubleshooting jaringan membutuhkan pemahaman " +
          "topologi, konfigurasi perangkat, analisis konektivitas, " +
          "serta dokumentasi akar penyebab gangguan.",

        solution:
          "Mengembangkan simulator NetOps untuk menampilkan topologi " +
          "jaringan interaktif, menyediakan terminal diagnostik CLI, " +
          "dan membantu proses analisis serta penyelesaian gangguan jaringan.",

        process:
          "Merancang visualisasi topologi jaringan, membuat simulasi " +
          "perintah diagnostik seperti ping, ipconfig, nslookup, " +
          "tracert, dan arp -a, mengembangkan empat skenario gangguan " +
          "jaringan, serta menyusun dokumentasi Root Cause Analysis (RCA).",

        outcome:
          "Menghasilkan simulator troubleshooting jaringan yang " +
          "mencakup analisis DNS Failure, VLAN/Subnet Mismatch, " +
          "Duplex Mismatch, dan Firewall Port Blocked, dilengkapi " +
          "visualisasi kondisi perangkat serta generator dokumentasi RCA.",
      },

      github: "",
      demo: "https://network-troble.vercel.app",
    },

    {
      id: "it-asset-inventory",
      title: "IT Asset & Inventory Management",
      category: "Data Management",
      year: "2026",
      thumb: "assets/images/project-5.png",

      description:
        "Sistem pengelolaan inventaris perangkat IT menggunakan " +
        "Microsoft Excel untuk mencatat aset, memantau kondisi " +
        "operasional, menghitung estimasi nilai buku, dan mengelola " +
        "riwayat servis serta mutasi perangkat.",

      tech: [
        "Microsoft Excel",
        "Excel Formulas",
        "COUNTIF",
        "SUMIF",
        "INDEX & MATCH",
        "Data Validation",
        "Dashboard & Charts",
      ],

      detail: {
        problem:
          "Pengelolaan aset IT membutuhkan pencatatan terstruktur " +
          "untuk memantau identitas perangkat, lokasi, pengguna, " +
          "kondisi operasional, nilai aset, dan masa berlaku garansi.",

        solution:
          "Membuat sistem inventaris berbasis Microsoft Excel " +
          "yang mengintegrasikan database perangkat, dashboard " +
          "ringkasan aset, serta pencatatan riwayat servis dan mutasi.",

        process:
          "Menyusun database inventaris dengan Asset ID, kategori, " +
          "serial number, divisi, PIC, lokasi, harga beli, dan garansi. " +
          "Menggunakan formula Excel untuk menghitung usia perangkat, " +
          "estimasi nilai buku, status garansi, serta rekapitulasi aset. " +
          "Menambahkan Data Validation, dashboard, dan grafik visualisasi.",

        outcome:
          "Menghasilkan workbook inventaris IT dengan tiga bagian " +
          "utama: Dashboard, Data Inventaris, dan Log Servis & Mutasi. " +
          "Dashboard menyajikan ringkasan jumlah perangkat, status " +
          "operasional, kategori aset, nilai aset, dan status garansi.",
      },

      github: "",
      download: "assets/documents/it-asset-inventory.xlsx",
      demo: "https://docs.google.com/spreadsheets/d/1hQ9a7UVaS-yAdT4bBplsS4mW0w05PBHW/edit?usp=sharing&ouid=109942062356823691048&rtpof=true&sd=true",
      download: "assets/documents/it-asset-inventory.xlsx",
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      when: "2023 — sekarang",
      title: "Organizer, Mobile Legends Tournament",
      desc: "Mengorganisasi turnamen Mobile Legends sejak 2023.",
    },
    {
      when: "—",
      title: "Esports Ecosystem",
      desc: "Aktif berpartisipasi dalam ekosistem esports Mobile Legends.",
    },
    {
      when: "—",
      title: "MSL Moonton",
      desc: "Pernah menjadi bagian dari MSL Moonton.",
    },
    {
      when: "—",
      title: "Academic Project Development",
      desc: "Pengalaman mengerjakan proyek pengembangan sistem selama kuliah.",
    },
  ],

  /* ---------- Education & Certifications ---------- */
  education: [
    {
      title: "S1 Teknik Informatika",
      sub: "Universitas Perwira Purbalingga",
      status: "",
    },
    {
      title: "AWS re/Start — Orbit Future Academy",
      sub: "Training program",
      status: "In Progress",
    },
  ],
  certifications: [
    {
      title: "IBM Granite Models for sSoftware Development · 2025",
      sub: "IBM SkillsBuild",
      status: "Selesai",
      image: "assets/images/ibm-1.jpg",
    },
    {
      title: "Use Generative AI for Software Development ",
      sub: "IBM SkillsBuild · 2025",
      status: "Selesai",
      image: "assets/images/ibm-2.jpg", // <-- Tambahkan path gambarnya di sini
    },
    {
      title: "Code Generation and Optimization Using IBM Granite ",
      sub: "IBM SkillsBuild · 2025",
      status: "Selesai",
      image: "assets/images/ibm-3.jpg", // <-- Tambahkan path gambarnya di sini
    },
    {
      title: "Certificate of Completion ",
      sub: "IBM SkillsBuild · 2025",
      status: "Selesai",
      image: "assets/images/ibm-4.jpg", // <-- Tambahkan path gambarnya di sini
    },
    {
      title: "Certificate for partisipation ",
      sub: "Reactory · 2025",
      status: "Selesai",
      image: "assets/images/revactory.jpg", // <-- Tambahkan path gambarnya di sini
    },
    {
      title: "Pendidik tersertifikasi Gemini",
      sub: "Google for Education · 2025",
      status: "",
      image: "assets/images/gemini.jpg",
    },
  ],
};
