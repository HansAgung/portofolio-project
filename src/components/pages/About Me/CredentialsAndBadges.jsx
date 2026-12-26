import React, { useState } from 'react';
import { Award, CheckCircle2, Lock, Download, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { milestoneAwards } from '../../../data/achievementsData';
import { hireProfile } from '../../../data/hireData';
import { useGameHUD } from '../../../hooks/useGameHUD';

const CATEGORIES = ['All', 'Hackathon', 'Engineering', 'Mobile', 'Community'];

const CredentialsAndBadges = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const { unlockedActions, badges, stats } = useGameHUD();

  const filteredAwards =
    activeCategory === 'All'
      ? milestoneAwards
      : milestoneAwards.filter((item) => item.category === activeCategory);

  const handleDownloadCv = () => {
    const cvContent = [
      `${hireProfile.fullName}`,
      `==================================================`,
      `Headline : ${hireProfile.cvSummary.headline}`,
      `Status   : ${hireProfile.availability}`,
      `Location : ${hireProfile.location}`,
      `Email    : ${hireProfile.email}`,
      ``,
      `HIGHLIGHT PENGALAMAN:`,
      ...hireProfile.cvSummary.experience.map((item, idx) => `${idx + 1}. ${item}`),
      ``,
      `CORE TECH STACK:`,
      hireProfile.cvSummary.coreStack.join(' • '),
    ].join('\n');

    const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Hans-Dev-Resume-Summary.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div id="credentials" className="space-y-16">
      {/* Milestones & Honors */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <p className="text-[11px] font-mono text-blue-400 uppercase tracking-widest flex items-center gap-2">
              <Award size={14} /> Milestones &amp; Honors
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mt-1">
              Pencapaian &amp; Pengakuan
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors ${
                  activeCategory === cat
                    ? 'bg-blue-600 border-blue-500 text-white'
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredAwards.map((award) => (
            <div
              key={award.id}
              className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 hover:border-slate-700 transition-colors space-y-2.5"
            >
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-400">
                  {award.category} · {award.year}
                </span>
                <span className="text-blue-400">{award.rank}</span>
              </div>
              <h3 className="text-base font-semibold text-white">{award.title}</h3>
              <p className="text-xs text-slate-400">{award.event}</p>
              <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800/60">
                {award.impact}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Compact Explorer Badges + Quick CV Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-8 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-mono text-blue-400 uppercase tracking-widest">
                Explorer Progress
              </p>
              <h3 className="text-lg font-bold text-white mt-0.5">
                Lv.{stats.level} {stats.levelTitle} · {stats.xp} XP
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {stats.visitedCount}/{stats.totalAreas} Areas
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {badges.map((badge) => {
              const unlocked = unlockedActions.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  className={`px-3.5 py-3 rounded-xl border flex items-center justify-between gap-3 ${
                    unlocked
                      ? 'bg-blue-500/10 border-blue-500/30'
                      : 'bg-slate-950/40 border-slate-800/70 opacity-60'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{badge.title}</p>
                    <p className="text-[11px] text-slate-400 truncate">{badge.desc}</p>
                  </div>
                  {unlocked ? (
                    <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  ) : (
                    <Lock size={14} className="text-slate-600 shrink-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <p className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest">
              Resume &amp; Hiring
            </p>
            <h3 className="text-lg font-bold text-white">Ringkasan CV</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {hireProfile.availability}. Unduh ringkasan profil teknis atau lanjut ke halaman Service &amp; Kontak.
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              onClick={handleDownloadCv}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <Download size={15} /> Unduh Ringkasan CV
            </button>
            <Link
              to="/service#contact"
              className="w-full py-2.5 px-4 rounded-xl border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
            >
              Hubungi Langsung <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CredentialsAndBadges;
