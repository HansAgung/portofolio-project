import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const SYSTEM_NODES = [
  {
    id: 'mobile',
    index: '01',
    name: 'MOBILE APP',
    role: 'Client — iOS & Android',
    summary:
      'Aplikasi mobile berjalan berdampingan dengan Web, mengirimkan request terstruktur ke Backend dan menerima hasil real-time untuk pengguna.',
    specs: ['Flutter / React Native', 'Offline Sync', 'Push & Telemetry'],
  },
  {
    id: 'web',
    index: '02',
    name: 'WEB APP',
    role: 'Client — Browser Interface',
    summary:
      'Antarmuka web modern yang berbagi kontrak API yang sama dengan Mobile, menjaga konsistensi pengalaman dan data.',
    specs: ['React / Next.js', 'Tailwind CSS', 'REST / GraphQL Client'],
  },
  {
    id: 'be',
    index: '03',
    name: 'BACKEND (BE)',
    role: 'Core — API & Orchestration',
    summary:
      'Pusat orkestrasi yang menghubungkan Mobile & Web dengan Database serta Machine Learning, mengelola autentikasi, validasi, dan logika bisnis.',
    specs: ['Node.js / Laravel', 'Auth & Rate Limit', 'API Gateway'],
  },
  {
    id: 'db',
    index: '04',
    name: 'DATABASE (DB)',
    role: 'Storage — Persistence',
    summary:
      'Menyimpan data transaksional, profil pengguna, dan log historis yang diakses secara aman oleh Backend.',
    specs: ['PostgreSQL / MySQL', 'Indexing & Relations', 'Data Integrity'],
  },
  {
    id: 'ml',
    index: '05',
    name: 'MACHINE LEARNING (ML)',
    role: 'Intelligence — Inference',
    summary:
      'Bekerja sama dengan Backend untuk menganalisis data dan menghasilkan prediksi, rekomendasi, atau automasi sesuai kebutuhan user.',
    specs: ['Python / Inference API', 'Feature Pipeline', 'Smart Output'],
  },
];

const AnatomyDiagram = () => {
  const [activeId, setActiveId] = useState('be');
  const activeNode = SYSTEM_NODES.find((n) => n.id === activeId) || SYSTEM_NODES[2];

  const getStroke = (id) =>
    activeId === id
      ? 'stroke-neutral-950 dark:stroke-white'
      : 'stroke-neutral-400 dark:stroke-neutral-600';

  const getWidth = (id) => (activeId === id ? 1.6 : 1);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left: System Architecture Plate */}
      <div className="lg:col-span-7 relative flex items-center justify-center border border-black/15 dark:border-white/15 bg-white dark:bg-[#0d0d0d] p-6 md:p-10 transition-colors">
        <span className="absolute top-3 left-4 text-[10px] font-mono tracking-widest text-neutral-500">
          Fig 1
        </span>
        <span className="absolute top-3 right-4 text-[10px] font-mono tracking-widest text-neutral-500 uppercase">
          SYSTEM ARCHITECTURE · FLOW
        </span>

        <svg
          viewBox="0 0 460 330"
          className="w-full max-w-[460px] h-auto select-none"
          aria-label="Mobile, Web, Backend, Database, and Machine Learning Architecture"
        >
          {/* Connection Lines */}
          <path
            d="M 105 85 L 180 148"
            fill="none"
            className="stroke-black/25 dark:stroke-white/25"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M 118 242 L 180 178"
            fill="none"
            className="stroke-black/25 dark:stroke-white/25"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="225"
            y1="196"
            x2="225"
            y2="242"
            className="stroke-black/30 dark:stroke-white/30"
            strokeWidth="1.2"
          />
          <line
            x1="270"
            y1="162"
            x2="332"
            y2="162"
            className="stroke-black/30 dark:stroke-white/30"
            strokeWidth="1.2"
          />

          {/* 01 / MOBILE APP (Smartphone Wireframe) */}
          <g
            onClick={() => setActiveId('mobile')}
            onMouseEnter={() => setActiveId('mobile')}
            className="cursor-pointer"
          >
            <rect
              x="44"
              y="32"
              width="52"
              height="92"
              rx="6"
              className={`fill-white dark:fill-neutral-950 ${getStroke('mobile')}`}
              strokeWidth={getWidth('mobile')}
            />
            {/* Speaker notch */}
            <line x1="62" y1="40" x2="78" y2="40" className={getStroke('mobile')} strokeWidth="1" />
            {/* Screen */}
            <rect
              x="50"
              y="46"
              width="40"
              height="64"
              fill="none"
              className={getStroke('mobile')}
              strokeWidth="0.75"
            />
            {/* UI lines inside phone */}
            <rect x="55" y="52" width="30" height="14" fill="none" className={getStroke('mobile')} strokeWidth="0.6" />
            <line x1="55" y1="74" x2="85" y2="74" className={getStroke('mobile')} strokeWidth="0.6" />
            <line x1="55" y1="82" x2="75" y2="82" className={getStroke('mobile')} strokeWidth="0.6" />
            {/* Home indicator */}
            <line x1="62" y1="117" x2="78" y2="117" className={getStroke('mobile')} strokeWidth="1" />
            <text x="44" y="138" className="fill-neutral-500 font-mono text-[9px]">
              01 MOBILE
            </text>
          </g>

          {/* 02 / WEB APP (Browser Window Wireframe) */}
          <g
            onClick={() => setActiveId('web')}
            onMouseEnter={() => setActiveId('web')}
            className="cursor-pointer"
          >
            <rect
              x="24"
              y="204"
              width="96"
              height="70"
              rx="3"
              className={`fill-white dark:fill-neutral-950 ${getStroke('web')}`}
              strokeWidth={getWidth('web')}
            />
            {/* Browser Top Bar */}
            <line x1="24" y1="218" x2="120" y2="218" className={getStroke('web')} strokeWidth="0.8" />
            <circle cx="32" cy="211" r="1.5" className="fill-neutral-400" />
            <circle cx="38" cy="211" r="1.5" className="fill-neutral-400" />
            <circle cx="44" cy="211" r="1.5" className="fill-neutral-400" />
            {/* Sidebar + Content Grid */}
            <line x1="46" y1="218" x2="46" y2="274" className={getStroke('web')} strokeWidth="0.7" />
            <rect x="53" y="226" width="58" height="18" fill="none" className={getStroke('web')} strokeWidth="0.6" />
            <rect x="53" y="250" width="26" height="16" fill="none" className={getStroke('web')} strokeWidth="0.6" />
            <rect x="85" y="250" width="26" height="16" fill="none" className={getStroke('web')} strokeWidth="0.6" />
            <text x="24" y="290" className="fill-neutral-500 font-mono text-[9px]">
              02 WEB APP
            </text>
          </g>

          {/* 03 / BACKEND (Server Rack Blades) */}
          <g
            onClick={() => setActiveId('be')}
            onMouseEnter={() => setActiveId('be')}
            className="cursor-pointer"
          >
            <rect
              x="180"
              y="124"
              width="90"
              height="72"
              rx="2"
              className={`fill-neutral-50 dark:fill-neutral-900 ${getStroke('be')}`}
              strokeWidth={getWidth('be')}
            />
            {/* 3 Server Blades */}
            {[134, 152, 170].map((y) => (
              <g key={y}>
                <rect
                  x="188"
                  y={y}
                  width="74"
                  height="12"
                  fill="none"
                  className={getStroke('be')}
                  strokeWidth="0.8"
                />
                <circle cx="195" cy={y + 6} r="1.5" className="fill-neutral-500" />
                <line x1="204" y1={y + 6} x2="254" y2={y + 6} className={getStroke('be')} strokeWidth="0.6" />
              </g>
            ))}
            <text x="180" y="116" className="fill-neutral-500 font-mono text-[9px]">
              03 BACKEND
            </text>
          </g>

          {/* 04 / DATABASE (Cylindrical Stack) */}
          <g
            onClick={() => setActiveId('db')}
            onMouseEnter={() => setActiveId('db')}
            className="cursor-pointer"
          >
            {/* Cylinder Body */}
            <path
              d="M 188 252 L 188 292 A 37 10 0 0 0 262 292 L 262 252"
              className={`fill-white dark:fill-neutral-950 ${getStroke('db')}`}
              strokeWidth={getWidth('db')}
            />
            {/* Top Ellipse */}
            <ellipse
              cx="225"
              cy="252"
              rx="37"
              ry="10"
              className={`fill-neutral-100 dark:fill-neutral-900 ${getStroke('db')}`}
              strokeWidth={getWidth('db')}
            />
            {/* Middle Data Rings */}
            <path
              d="M 188 266 A 37 10 0 0 0 262 266"
              fill="none"
              className={getStroke('db')}
              strokeWidth="0.8"
            />
            <path
              d="M 188 279 A 37 10 0 0 0 262 279"
              fill="none"
              className={getStroke('db')}
              strokeWidth="0.8"
            />
            <text x="188" y="318" className="fill-neutral-500 font-mono text-[9px]">
              04 DATABASE
            </text>
          </g>

          {/* 05 / MACHINE LEARNING (Neural Network Graph) */}
          <g
            onClick={() => setActiveId('ml')}
            onMouseEnter={() => setActiveId('ml')}
            className="cursor-pointer"
          >
            <rect
              x="332"
              y="120"
              width="98"
              height="84"
              rx="3"
              className={`fill-white dark:fill-neutral-950 ${getStroke('ml')}`}
              strokeWidth={getWidth('ml')}
            />
            {/* Neural Connections */}
            {[142, 162, 182].map((y1) =>
              [148, 176].map((y2) => (
                <line
                  key={`${y1}-${y2}`}
                  x1="352"
                  y1={y1}
                  x2="382"
                  y2={y2}
                  className={getStroke('ml')}
                  strokeWidth="0.6"
                />
              ))
            )}
            {[148, 176].map((y2) => (
              <line
                key={`out-${y2}`}
                x1="382"
                y1={y2}
                x2="410"
                y2="162"
                className={getStroke('ml')}
                strokeWidth="0.6"
              />
            ))}
            {/* Input Layer Nodes */}
            {[142, 162, 182].map((y) => (
              <circle
                key={`in-${y}`}
                cx="352"
                cy={y}
                r="3.5"
                className={`fill-white dark:fill-neutral-950 ${getStroke('ml')}`}
                strokeWidth="1"
              />
            ))}
            {/* Hidden Layer Nodes */}
            {[148, 176].map((y) => (
              <circle
                key={`hid-${y}`}
                cx="382"
                cy={y}
                r="3.5"
                className={`fill-white dark:fill-neutral-950 ${getStroke('ml')}`}
                strokeWidth="1"
              />
            ))}
            {/* Output Node */}
            <circle
              cx="410"
              cy="162"
              r="4.5"
              className={`fill-neutral-950 dark:fill-white ${getStroke('ml')}`}
              strokeWidth="1"
            />
            <text x="332" y="218" className="fill-neutral-500 font-mono text-[9px]">
              05 ML ENGINE
            </text>
          </g>
        </svg>
      </div>

      {/* Right: Inspection Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
        <div className="space-y-2">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
            Architecture Index — Select Node
          </p>
          <div className="grid grid-cols-2 gap-2">
            {SYSTEM_NODES.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`text-left px-3 py-2.5 border transition-colors ${
                    isActive
                      ? 'border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black'
                      : 'border-black/15 dark:border-white/15 bg-transparent text-neutral-600 dark:text-neutral-400 hover:border-black/40 dark:hover:border-white/40'
                  }`}
                >
                  <span className="block text-[10px] font-mono opacity-70">{item.index}</span>
                  <span className="block text-xs font-medium tracking-wide">{item.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <Motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="border-t border-black/15 dark:border-white/15 pt-5 space-y-4"
          >
            <div>
              <span className="text-[11px] font-mono text-neutral-500">
                {activeNode.index} / {activeNode.name}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-neutral-950 dark:text-white mt-1">
                {activeNode.role}
              </h3>
            </div>

            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {activeNode.summary}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {activeNode.specs.map((spec) => (
                <span
                  key={spec}
                  className="text-[11px] font-mono px-2.5 py-1 border border-black/15 dark:border-white/15 text-neutral-700 dark:text-neutral-300"
                >
                  {spec}
                </span>
              ))}
            </div>
          </Motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AnatomyDiagram;
