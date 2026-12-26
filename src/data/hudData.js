export const EXPLORATION_AREAS = [
  { path: '/', label: 'Home Lobby', xp: 50 },
  { path: '/about-me', label: 'About & Credentials', xp: 100 },
  { path: '/project', label: 'Projects & Lab', xp: 100 },
  { path: '/IlmuDaging', label: 'Ilmu Daging', xp: 100 },
  { path: '/service', label: 'Service & Hire', xp: 100 },
];

export const ACTION_BADGES = [
  {
    id: 'first_contact',
    title: 'Lobby Arrival',
    desc: 'Membuka beranda utama Hans.Dev.',
    xp: 25,
    tier: 'Starter',
  },
  {
    id: 'theme_shifter',
    title: 'Theme Switcher',
    desc: 'Menguji mode Dark & Light di Navbar.',
    xp: 40,
    tier: 'UI',
  },
  {
    id: 'lab_tinkerer',
    title: 'Lab Explorer',
    desc: 'Mencoba eksperimen interaktif di tab Lab.',
    xp: 60,
    tier: 'Tech',
  },
  {
    id: 'guild_messenger',
    title: 'Direct Envoy',
    desc: 'Mengirim pesan atau menjadwalkan diskusi.',
    xp: 80,
    tier: 'Connect',
  },
  {
    id: 'full_explorer',
    title: 'Full Map Clear',
    desc: 'Mengunjungi seluruh 5 halaman utama portofolio.',
    xp: 120,
    tier: 'Master',
  },
];
