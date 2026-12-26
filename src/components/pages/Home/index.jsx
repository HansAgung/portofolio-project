import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import AnatomyDiagram from './AnatomyDiagram';
import Footer from '../../Footer';
import { projects } from '../../../data/projectData';
import photo1 from '../../../assets/1.jpeg';
import photo2 from '../../../assets/2.jpeg';
import photo3 from '../../../assets/3.jpeg';

const CAPABILITIES = [
  {
    index: '01',
    title: 'Frontend Architecture',
    items: ['React & Next.js', 'TypeScript', 'Tailwind CSS', 'Design Systems'],
  },
  {
    index: '02',
    title: 'Backend & Data',
    items: ['Node.js & Express', 'REST & GraphQL', 'PostgreSQL / MongoDB', 'Auth & Security'],
  },
  {
    index: '03',
    title: 'Craft & Delivery',
    items: ['System Design', 'Performance Audits', 'Git & CI/CD', 'Technical Writing'],
  },
];

const HomePage = () => {
  const featuredProjects = (projects || []).slice(0, 3);
  const [mobilePhotoIdx, setMobilePhotoIdx] = useState(0);
  const heroPhotos = [photo1, photo2, photo3];

  useEffect(() => {
    const timer = setInterval(() => {
      setMobilePhotoIdx((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-[#fafafa] dark:bg-[#0a0a0a] text-neutral-950 dark:text-[#fafafa] min-h-screen pt-16 transition-colors">
      {/* SECTION 1: FULL-SCREEN HERO WITH 3-PHOTO MONOCHROME BACKDROP */}
      <section className="relative w-full min-h-[calc(100vh-4rem)] flex items-center overflow-hidden border-b border-black/10 dark:border-white/10">
        {/* Desktop: 3-Panel Full-Screen Monochrome Photo Strip */}
        <div className="hidden md:grid absolute inset-0 grid-cols-3 pointer-events-none select-none">
          {heroPhotos.map((src, i) => (
            <div key={i} className="relative w-full h-full overflow-hidden">
              <img
                src={src}
                alt={`Hans portrait ${i + 1}`}
                className="w-full h-full object-cover grayscale brightness-90 contrast-125 dark:brightness-100 dark:contrast-110"
              />
            </div>
          ))}
        </div>

        {/* Mobile: Single Auto-Cycling Monochrome Photo */}
        <div className="md:hidden absolute inset-0 pointer-events-none select-none">
          <AnimatePresence mode="wait">
            <Motion.img
              key={mobilePhotoIdx}
              src={heroPhotos[mobilePhotoIdx]}
              alt={`Hans portrait ${mobilePhotoIdx + 1}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full h-full object-cover grayscale brightness-90 contrast-125 dark:brightness-100 dark:contrast-110"
            />
          </AnimatePresence>
        </div>

        {/* Light / Dark Mode Readability Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/35 to-black/10 dark:from-black/80 dark:via-black/60 dark:to-black/45" />

        {/* Foreground Content */}
        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 py-24">
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl space-y-8"
          >
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-700 dark:text-neutral-300">
              Full-Stack Engineer &amp; System Architect
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-[1.08] text-neutral-950 dark:text-white">
              Building structured, purposeful software in monochrome clarity.
            </h1>

            <p className="text-base md:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-xl">
              Saya merancang dan membangun aplikasi web yang bersih, cepat, dan mudah dipelihara—tanpa
              kompleksitas yang tidak perlu.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/project"
                className="inline-flex items-center gap-2 px-6 py-3 bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-mono uppercase tracking-wider hover:opacity-85 transition-opacity"
              >
                View Projects <ArrowUpRight size={14} />
              </Link>
              <Link
                to="/service"
                className="inline-flex items-center gap-2 px-6 py-3 border border-black/30 dark:border-white/30 bg-white/60 dark:bg-black/40 text-neutral-950 dark:text-white text-xs font-mono uppercase tracking-wider hover:border-black dark:hover:border-white transition-colors"
              >
                Work With Me
              </Link>
            </div>
          </Motion.div>
        </div>
      </section>

      {/* SECTION 2: CAMERA ANATOMY (EXPLODED VIEW) */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 border-b border-black/10 dark:border-white/10">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
              01 / Methodology
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white mt-2">
              Anatomy of a System
            </h2>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-md">
            Bagaimana Mobile dan Web bekerja berdampingan melalui Backend dan Database, serta
            berkolaborasi dengan Machine Learning untuk menghasilkan solusi yang tepat.
          </p>
        </div>

        <AnatomyDiagram />
      </section>

      {/* SECTION 3: SELECTED WORKS */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 border-b border-black/10 dark:border-white/10">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
              02 / Selected Works
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white mt-2">
              Recent Projects
            </h2>
          </div>
          <Link
            to="/project"
            className="text-xs font-mono uppercase tracking-wider text-neutral-500 hover:text-neutral-950 dark:hover:text-white inline-flex items-center gap-1 transition-colors"
          >
            All Projects <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-b border-black/10 dark:border-white/10">
          {featuredProjects.map((proj, idx) => (
            <Link
              key={proj.id || idx}
              to="/project"
              className="group py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-black/[0.02] dark:hover:bg-white/[0.02] px-2 transition-colors"
            >
              <div className="flex items-baseline gap-6">
                <span className="text-xs font-mono text-neutral-500">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-medium text-neutral-950 dark:text-white group-hover:underline underline-offset-4">
                    {proj.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-1">
                    {proj.description || proj.desc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-10 md:pl-0">
                {(proj.techStack || proj.tech || proj.tags || []).slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono uppercase px-2 py-0.5 border border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-400"
                  >
                    {tag}
                  </span>
                ))}
                <ArrowUpRight
                  size={16}
                  className="text-neutral-400 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors ml-2"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 4: CAPABILITIES */}
      <section className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <div className="mb-12">
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
            03 / Capabilities
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white mt-2">
            Technical Discipline
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className="border border-black/10 dark:border-white/10 bg-white dark:bg-transparent p-6 space-y-4"
            >
              <span className="text-xs font-mono text-neutral-500">{cap.index}</span>
              <h3 className="text-base font-semibold text-neutral-950 dark:text-white">
                {cap.title}
              </h3>
              <ul className="space-y-2 pt-2 border-t border-black/10 dark:border-white/10">
                {cap.items.map((item) => (
                  <li key={item} className="text-sm text-neutral-600 dark:text-neutral-400">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
