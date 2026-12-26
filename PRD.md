# Product Requirements Document (PRD): Gamified Professional Portfolio

## 1. Project Overview & Goals
* **Objective:** Membangun website portofolio profesional yang interaktif untuk menampilkan keahlian teknis, pengalaman kerja, dan studi kasus proyek secara menarik kepada *recruiter*, *hiring manager*, maupun klien.
* **Target Audience:** Tech recruiters, engineering managers, dan sesama developer.
* **Core Value Proposition:** Menggabungkan kredibilitas profesional dengan elemen **gamifikasi** agar pengalaman menjelajahi portofolio terasa interaktif, berkesan, dan tidak membosankan.

---

## 2. Tech Stack & Deployment Architecture
* **Build Tool & Framework:** Vite.js (React.js + TypeScript/JavaScript — *sesuaikan dengan preferensi*). Dipilih untuk performa *bundling* yang ringan, *fast HMR*, dan optimasi aset statis.
* **Styling:** Tailwind CSS (disarankan untuk mempermudah implementasi *Dark/Light theme toggle* dan responsivitas).
* **Animation / Interactivity:** Framer Motion (untuk transisi halaman, efek gamifikasi, dan *micro-interactions*).
* **Routing:** React Router DOM (gunakan `HashRouter` atau konfigurasi `base` path yang sesuai agar kompatibel dengan GitHub Pages).
* **Hosting & CI/CD:** GitHub Pages (otomatis *deploy* melalui GitHub Actions atau package `gh-pages`).

---

## 3. Information Architecture & Page Specifications

Navigasi utama diringkas menjadi **4 menu + 1 brand tengah (`Hans.Dev`)** dengan konsep **Minimalist Gamification HUD** (bersih, tenang, dan mudah dipindai tanpa menu berlebihan):

### A. Home (`/`) — Main Lobby
* **Tujuan:** Memberikan impresi pertama yang kuat dan langsung memperkenalkan identitas profesional.
* **Konten Utama:**
  * Hero section dengan sapaan interaktif, nama, *role* utama, dan status ketersediaan profesional.
  * Ringkasan *About* & *Skills* dalam *snapped sections* yang bersih.
  * *Call-to-Action* (CTA) langsung menuju halaman **About**, **Project**, atau **Service & Hire**.

### B. About (`/about-me`) — Profile, Credentials & Trophy Room
* **Tujuan:** Menyatukan profil karakter, pengalaman kerja, sertifikasi, penghargaan, *visitor badges*, dan *tech stack* dalam satu laman terstruktur.
* **Konten Utama:**
  * **Bio & Career Timeline:** Ringkasan perjalanan karier profesional (*Milestone Timeline*).
  * **Trophy Room & Achievements (Terintegrasi):** Sertifikat terverifikasi, daftar penghargaan/milestone yang dapat difilter, serta *Visitor Exploration Badges*.
  * **Tech Stack & Quick CV:** Pengelompokan keahlian (*Technical Arsenal*) dan akses cepat unduh ringkasan CV / tautan sosial.

### C. Project (`/project`) — Quest Archive & Interactive Lab
* **Tujuan:** Memamerkan karya nyata beserta dampak teknisnya sekaligus menyediakan ruang eksperimen interaktif dalam satu halaman bertab.
* **Konten Utama:**
  * **Tab 1 — Quest Archive:** Peta eksplorasi proyek (*Realm Map*) dan drawer studi kasus (Masalah -> Solusi -> Dampak).
  * **Tab 2 — Interactive Lab:** Sandbox teknis minimalis (*3D Cyber Core*, *HUD Glass Token Generator*, dan *XP State Simulator*).

### D. Ilmu Daging (`/IlmuDaging`) — Knowledge Base
* **Tujuan:** Menunjukkan *thought leadership* melalui catatan praktis, forum ilmu, dan asisten tanya-jawab interaktif.
* **Konten Utama:**
  * Orbit sistem pengetahuan dengan sub-halaman **Tanya Jawab (`HansAI`)** dan **Forum Ilmu**.
  * *Catatan Teknis untuk AI:* Konten disimpan secara lokal menggunakan file JS/JSON statis (`src/data/...`) tanpa database eksternal.

### E. Service (`/service`) — Services, Party Reviews & Guild Hall (Contact)
* **Tujuan:** Menyatukan penawaran layanan, testimoni kolaborasi, dan jalur rekrutmen/kontak cepat dalam satu alur konversi yang rapi.
* **Konten Utama:**
  * **Services & Packages:** Layanan utama, *Benefits*, *Discount Mini-Game*, dan tabel paket.
  * **Party Reviews (Terintegrasi):** Ulasan klien, *engineering lead*, dan rekan tim dengan filter peran.
  * **Guild Hall & Quick Contact (Terintegrasi):** Indikator ketersediaan (*Open to Work / Freelance*), salin email satu klik, unduh ringkasan CV, pilih slot diskusi, dan form pesan / *Quest Brief*.

---

## 4. Design System & Minimalist Gamification Concept

### A. Visual & Theme System
* **Primary Brand Color:** Deep Navy / Slate (`#020617` / `#0B1120`) pada Dark Mode dan Off-White (`#F8FAFC`) pada Light Mode, dengan 1 warna aksen utama (*Electric Blue* `#2563EB` / `#38BDF8`) serta indikator status hijau halus (`#10B981`).
* **Theme Switcher (Dark & Light Mode):**
  * Tombol *toggle* tema yang ringkas di ujung Navbar (dan menu mobile), tersimpan di `localStorage`.

### B. Minimalist Gamification Mechanics (UI/UX)
* **Micro-HUD Navigation:** Indikator level & XP ringkas (`Lv.1 · 120 XP`) beserta garis progres tipis di tepi bawah Navbar, yang saat diklik membuka *Quest Log Drawer* minimalis untuk melihat progres eksplorasi laman dan *Visitor Badges*.
* **Visual Restraint Rule:** Hindari dekorasi neon berlebihan, animasi berulang yang mengganggu, atau terlalu banyak warna aksen sekaligus. Elemen gamifikasi harus terasa **rapi, fungsional, dan modern** sehingga kredibilitas profesional tetap menjadi fokus utama.

---

## 5. Non-Functional Requirements
* **Performance:** Skor Lighthouse Performance minimal 90+. Gunakan *lazy loading* untuk gambar dan aset berat.
* **Responsiveness:** Tampilan harus optimal di perangkat Desktop, Tablet, dan Mobile (*mobile-first approach* untuk navigasi).
* **SEO & Metadata:** Konfigurasi `title`, `meta description`, dan *Open Graph tags* pada `index.html` agar tautan terlihat profesional saat dibagikan di LinkedIn atau WhatsApp.

---

## 6. Instructions for AI Assistant
* Gunakan arsitektur komponen yang modular dan bersih (`src/components`, `src/pages`, `src/data`, `src/hooks`).
* Pisahkan data statis (daftar proyek, pengalaman kerja, artikel *Ilmu Daging*) ke dalam file data terpisah (`src/data/...`) agar mudah diperbarui di masa depan tanpa mengubah logika komponen UI.
* Pastikan konfigurasi `vite.config.js` siap untuk *deployment* ke GitHub Pages.