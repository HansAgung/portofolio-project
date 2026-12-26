import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Footer from '../../../components/Footer';

const INSIGHT_MODULES = [
  {
    index: '01',
    title: 'Tanya Jawab (Hans AI)',
    description:
      'Asisten tanya jawab teknis seputar arsitektur sistem, pengalaman, dan pendekatan pengembangan.',
    path: '/IlmuDaging/tanya-jawab',
  },
  {
    index: '02',
    title: 'Forum Ilmu',
    description:
      'Catatan ringkas, pola desain, dan pembelajaran teknis dari proyek-proyek nyata.',
    path: '/IlmuDaging/forum-ilmu',
  },
];

const IlmuDagingPage = () => {
  return (
    <div className="bg-[#fafafa] dark:bg-[#0a0a0a] min-h-screen text-neutral-950 dark:text-[#fafafa] flex flex-col pt-16 transition-colors">
      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-20 space-y-14">
        <div className="space-y-4 border-b border-black/10 dark:border-white/10 pb-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
            Insights &amp; Notes
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">
            Ilmu Daging
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xl">
            Dokumentasi pemikiran teknis, tanya jawab interaktif, dan catatan engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INSIGHT_MODULES.map((mod) => (
            <Link
              key={mod.path}
              to={mod.path}
              className="group border border-black/10 dark:border-white/10 bg-white dark:bg-transparent p-8 flex flex-col justify-between space-y-8 hover:border-black/40 dark:hover:border-white/40 transition-colors"
            >
              <div className="space-y-3">
                <span className="text-xs font-mono text-neutral-500">{mod.index}</span>
                <h2 className="text-2xl font-semibold text-neutral-950 dark:text-white group-hover:underline underline-offset-4">
                  {mod.title}
                </h2>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{mod.description}</p>
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-950 dark:text-white">
                Open <ArrowUpRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default IlmuDagingPage;
