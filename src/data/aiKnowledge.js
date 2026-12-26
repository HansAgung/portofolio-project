export const HANS_AI_KNOWLEDGE = {
  "siapa kamu":
    "Saya adalah HANS.AI, asisten virtual yang diprogram oleh Hans Agung untuk menjawab pertanyaan seputar profil, arsitektur sistem, proyek, dan layanan pengembangannya.",
  "siapa hans":
    "Hans Agung adalah Software Engineer & System Architect yang berfokus pada pengembangan aplikasi Mobile (Flutter, React Native, VIPER, Clean Architecture), Web System (React, Next.js, Laravel, PHP), serta integrasi Machine Learning.",
  "hans tu apa":
    "Hans (Hans Agung) adalah Software Engineer & System Architect asal Jakarta Selatan yang merancang dan membangun sistem web, mobile, serta solusi berbasis Machine Learning.",
  "apa keahlian":
    "Keahlian utama Hans mencakup: (1) Mobile Development (Flutter, Dart, React Native, VIPER/Clean Architecture), (2) Web & Backend (React, Next.js, Laravel, PHP, Node.js, REST/GraphQL), (3) Database (MySQL, PostgreSQL, Firebase), dan (4) Machine Learning (Python, TensorFlow, OpenCV).",
  "tech stack":
    "Stack utama yang digunakan Hans: React, Next.js, Tailwind CSS untuk Web; Flutter & React Native untuk Mobile; Laravel, Node.js, dan Python untuk Backend/ML; serta PostgreSQL, MySQL, dan Firebase untuk Database.",
  "arsitektur":
    "Hans menerapkan prinsip Clean Architecture, VIPER (untuk mobile), dan pemisahan layer yang jelas antara Client (Mobile/Web), Backend API, Database, serta Engine Machine Learning agar sistem mudah diuji dan dipelihara.",
  "machine learning":
    "Di bidang Machine Learning, Hans berpengalaman membangun pipeline pemrosesan data dan model inferensi menggunakan Python, TensorFlow, dan OpenCV yang terintegrasi dengan Backend API.",
  "proyek":
    "Beberapa proyek unggulan Hans antara lain: Gema Enterprise (Sistem Inventaris PHP/Laravel), MathPlay Gasing (Aplikasi Edukasi Mobile Flutter), NeuralHans AI (Computer Vision & ML dengan Python/TensorFlow/OpenCV), dan HKBP Palmarum App.",
  "gema enterprise":
    "Gema Enterprise adalah sistem manajemen inventaris dan operasional berbasis Web (Laravel, PHP, MySQL) yang dirancang untuk efisiensi pencatatan dan pelaporan.",
  "mathplay":
    "MathPlay Gasing adalah aplikasi mobile edukasi berbasis Flutter, Dart, dan Firebase untuk membantu pembelajaran matematika secara interaktif.",
  "layanan":
    "Hans membuka layanan untuk: UI/UX Design, Web Development, Mobile App Development, serta Machine Learning & System Architecture. Anda dapat menghubungi melalui halaman Services atau email ke hans.dev.contact@gmail.com.",
  "kontak":
    "Anda dapat menghubungi Hans melalui email di hans.dev.contact@gmail.com atau melalui halaman Services untuk mendiskusikan kebutuhan proyek Anda.",
  "pengalaman":
    "Hans memulai perjalanan rekayasa perangkat lunak sejak masa studi (2019–2021) pada fondasi algoritma & basis data, berlanjut ke Full-Stack Development (2021–2023), hingga System & Product Craft (2023–sekarang).",
  "tinggal":
    "Hans Agung berdomisili di Jakarta Selatan, Indonesia, dan terbuka untuk kolaborasi proyek secara remote maupun on-site.",
  "hobi":
    "Di luar pekerjaan proyek, Hans gemar mengeksplorasi teknologi baru seperti Machine Learning, menyempurnakan desain antarmuka minimalis, dan menulis catatan teknis.",
  "halo":
    "Halo! Ada yang ingin Anda ketahui tentang Hans Agung, proyeknya, atau layanan pengembangannya?",
  "default":
    "Maaf, saya belum memiliki informasi spesifik mengenai hal tersebut. Anda bisa menanyakan tentang: 'Siapa Hans Agung?', 'Apa keahlian & tech stack-nya?', 'Proyek apa saja yang pernah dibuat?', 'Layanan & kontak', atau 'Pengalaman kerja'.",
};

export const getAiResponse = (userMessage) => {
  const cleanMessage = userMessage.toLowerCase().trim();
  for (const key in HANS_AI_KNOWLEDGE) {
    if (key !== "default" && cleanMessage.includes(key)) {
      return HANS_AI_KNOWLEDGE[key];
    }
  }
  return HANS_AI_KNOWLEDGE["default"];
};
