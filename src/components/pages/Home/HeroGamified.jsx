import React from 'react';
import { motion as Motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { NavHashLink } from 'react-router-hash-link';
import { ArrowRight } from 'lucide-react';
import photo1 from '../../../assets/1.jpeg';
import photo2 from '../../../assets/2.jpeg';
import photo3 from '../../../assets/3.jpeg';

const HeroGamified = () => {
  const images = [photo2, photo1, photo3];

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center pt-16 overflow-hidden bg-[#020617]">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0 flex w-full h-full opacity-35">
        {images.map((img, index) => (
          <div
            key={index}
            className="h-full flex-1 bg-cover bg-center bg-no-repeat border-x border-white/5 grayscale-[0.4]"
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/70 via-[#020617]/60 to-[#020617]" />
      </div>

      {/* Subtle Minimal Grid */}
      <div className="absolute inset-0 z-10 bg-[linear-gradient(to_right,#94a3b80d_1px,transparent_1px),linear-gradient(to_bottom,#94a3b80d_1px,transparent_1px)] bg-[size:48px_48px]" />

      {/* Main Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto space-y-6">
        <Motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900/70 border border-slate-800 text-[11px] font-mono text-slate-300"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Player One Ready · Open to Work
        </Motion.div>

        <Motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.08]"
        >
          Leveling Up <br />
          <span className="text-blue-500">Digital Worlds</span>
        </Motion.h1>

        <Motion.p
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.18 }}
          className="text-sm md:text-base text-slate-300 max-w-xl mx-auto"
        >
          Full-Stack Web &amp; Mobile Engineer yang merancang antarmuka interaktif, arsitektur skalabel, dan pengalaman produk yang bersih.
        </Motion.p>

        <Motion.div
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.24 }}
          className="flex flex-wrap items-center justify-center gap-3 pt-2"
        >
          <NavHashLink
            smooth
            to="/about-me#experience-section"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold tracking-wide flex items-center gap-2 transition-colors"
          >
            Mulai Eksplorasi <ArrowRight size={15} />
          </NavHashLink>
          <Link
            to="/service#contact"
            className="px-6 py-3 rounded-xl bg-slate-900/70 border border-slate-700 hover:border-slate-500 text-slate-200 text-xs font-semibold tracking-wide transition-colors"
          >
            Hubungi &amp; CV
          </Link>
        </Motion.div>
      </div>

      {/* Minimal Corner HUD Metadata */}
      <div className="absolute bottom-8 left-8 hidden md:block border-l border-slate-700 pl-3 z-20">
        <p className="text-[10px] text-slate-500 font-mono uppercase">Core Stack</p>
        <p className="text-xs font-medium text-slate-200">React · Laravel · React Native</p>
      </div>

      <div className="absolute bottom-8 right-8 hidden md:block text-right z-20">
        <p className="text-[10px] text-slate-500 font-mono uppercase">Status</p>
        <p className="text-xs font-mono text-emerald-400">Online // Ready</p>
      </div>
    </section>
  );
};

export default HeroGamified;
