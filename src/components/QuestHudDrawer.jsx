import React from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X, CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { useGameHUD } from '../hooks/useGameHUD';

const QuestHudDrawer = () => {
  const {
    isHudOpen,
    setIsHudOpen,
    visitedRoutes,
    unlockedActions,
    areas,
    badges,
    stats,
    resetProgress,
  } = useGameHUD();

  const xpPercent = Math.min(100, Math.round((stats.xp / stats.maxXp) * 100));

  return (
    <AnimatePresence>
      {isHudOpen && (
        <>
          <Motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsHudOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs z-[140]"
          />

          <Motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 h-full w-full max-w-sm bg-[#020617] border-l border-slate-800 z-[150] p-6 flex flex-col gap-6 overflow-y-auto shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <p className="text-[11px] font-mono text-blue-400 uppercase tracking-widest">
                  Explorer Log
                </p>
                <h2 className="text-xl font-bold text-white mt-0.5">
                  Lv.{stats.level} · {stats.levelTitle}
                </h2>
              </div>
              <button
                onClick={() => setIsHudOpen(false)}
                aria-label="Close Quest HUD"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Minimal XP Bar */}
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Progress Eksplorasi</span>
                <span className="font-mono text-blue-400">
                  {stats.xp} / {stats.maxXp} XP
                </span>
              </div>

              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <Motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${xpPercent}%` }}
                  transition={{ duration: 0.35 }}
                  className="h-full bg-blue-500 rounded-full"
                />
              </div>

              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span>
                  {stats.visitedCount}/{stats.totalAreas} Halaman
                </span>
                <span>{stats.explorationPercent}%</span>
              </div>
            </div>

            {/* Page Checkpoints */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Peta Portofolio
              </p>
              <div className="space-y-1.5">
                {areas.map((area) => {
                  const visited = visitedRoutes.includes(area.path);
                  return (
                    <Link
                      key={area.path}
                      to={area.path}
                      onClick={() => setIsHudOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs transition-colors ${
                        visited
                          ? 'bg-blue-500/10 border-blue-500/30 text-white'
                          : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        {visited ? (
                          <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                        ) : (
                          <Circle size={14} className="text-slate-600 shrink-0" />
                        )}
                        <span className="font-medium">{area.label}</span>
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">+{area.xp}</span>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Minimal Badges */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                Lencana Pengunjung
              </p>
              <div className="space-y-1.5">
                {badges.map((badge) => {
                  const unlocked = unlockedActions.includes(badge.id);
                  return (
                    <div
                      key={badge.id}
                      className={`px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-3 ${
                        unlocked
                          ? 'bg-slate-900/60 border-slate-700'
                          : 'bg-slate-900/20 border-slate-800/60 opacity-55'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-white">{badge.title}</p>
                        <p className="text-[11px] text-slate-400">{badge.desc}</p>
                      </div>
                      <span className="text-[10px] font-mono text-blue-400 shrink-0">
                        {unlocked ? '✓' : `+${badge.xp}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-auto pt-4 border-t border-slate-800 flex items-center justify-between gap-2">
              <Link
                to="/about-me#credentials"
                onClick={() => setIsHudOpen(false)}
                className="flex-1 text-center py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition-colors"
              >
                Lihat Trophy &amp; CV
              </Link>
              <button
                onClick={resetProgress}
                title="Reset Progress"
                className="p-2.5 rounded-xl border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-colors"
              >
                <RotateCcw size={15} />
              </button>
            </div>
          </Motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default QuestHudDrawer;
