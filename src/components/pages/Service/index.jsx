import React from 'react';
import { Mail, ArrowUpRight, Layout, Globe, Smartphone, Cpu } from 'lucide-react';
import Footer from '../../../components/Footer';

const SERVICES = [
  {
    index: '01',
    icon: Layout,
    title: 'UI/UX Design',
    desc: 'Desain antarmuka minimalis dan sistem desain terstruktur menggunakan Figma.',
  },
  {
    index: '02',
    icon: Globe,
    title: 'Web Development',
    desc: 'Pengembangan aplikasi web modern (React, Next.js, Laravel) yang cepat dan terukur.',
  },
  {
    index: '03',
    icon: Smartphone,
    title: 'Mobile App Development',
    desc: 'Aplikasi Android/iOS (Flutter/React Native) dengan arsitektur bersih dan pengujian ketat.',
  },
  {
    index: '04',
    icon: Cpu,
    title: 'Machine Learning',
    desc: 'Pengembangan model machine learning, pemrosesan data, dan integrasi AI untuk solusi cerdas.',
  },
];

const ServicesPage = () => {
  return (
    <div className="bg-[#fafafa] dark:bg-[#0a0a0a] min-h-screen text-neutral-950 dark:text-[#fafafa] flex flex-col pt-16 transition-colors">
      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-20 space-y-20">
        {/* Header */}
        <div className="space-y-4 border-b border-black/10 dark:border-white/10 pb-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
            Services &amp; Collaboration
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">
            Layanan &amp; Kontak
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xl">
            Terbuka untuk kolaborasi proyek terpilih, konsultasi arsitektur, dan pengembangan produk
            digital.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.index}
                className="border border-black/10 dark:border-white/10 bg-white dark:bg-transparent p-8 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-500">{s.index}</span>
                  <Icon size={18} className="text-neutral-700 dark:text-neutral-300" />
                </div>
                <h2 className="text-xl font-semibold text-neutral-950 dark:text-white">{s.title}</h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Direct Contact */}
        <div className="border border-black/15 dark:border-white/15 bg-white dark:bg-transparent p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
              Direct Inquiry
            </p>
            <h2 className="text-2xl font-semibold text-neutral-950 dark:text-white">
              Diskusikan kebutuhan proyek Anda
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Kirimkan ringkasan singkat mengenai ruang lingkup dan target waktu Anda.
            </p>
          </div>

          <a
            href="mailto:hans.dev.contact@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-mono uppercase tracking-wider hover:opacity-85 transition-opacity shrink-0"
          >
            <Mail size={14} /> Email Me <ArrowUpRight size={14} />
          </a>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;
