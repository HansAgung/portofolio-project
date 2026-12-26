import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Cpu, Sliders, Activity, Copy, Check } from 'lucide-react';
import { useGameHUD } from '../../../hooks/useGameHUD';

const CyberCoreMesh = ({ color, speed, wireframe }) => {
  const meshRef = useRef(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * speed * 0.55;
    meshRef.current.rotation.y += delta * speed * 0.9;
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1.2, 0.35, 112, 20]} />
      <meshStandardMaterial
        color={color}
        metalness={0.5}
        roughness={0.3}
        wireframe={wireframe}
      />
    </mesh>
  );
};

const MODULES = [
  { id: '3d', label: '3D Mesh', icon: Cpu },
  { id: 'glass', label: 'Glass Tokens', icon: Sliders },
  { id: 'sim', label: 'XP State', icon: Activity },
];

const ACCENTS = [
  { name: 'Blue', hex: '#3b82f6' },
  { name: 'Emerald', hex: '#10b981' },
  { name: 'Slate', hex: '#94a3b8' },
];

const MOCK_QUESTS = [
  { id: 'q1', name: 'Deploy Vite + GitHub Pages', xp: 150 },
  { id: 'q2', name: 'Lighthouse Performance > 90', xp: 200 },
  { id: 'q3', name: 'Dark / Light Theme Persistence', xp: 120 },
  { id: 'q4', name: 'Interactive 3D Canvas', xp: 240 },
];

const LabSandbox = () => {
  const { awardAction } = useGameHUD();
  const [activeModule, setActiveModule] = useState('3d');

  // 3D state
  const [coreColor, setCoreColor] = useState('#3b82f6');
  const [spinSpeed, setSpinSpeed] = useState(0.8);
  const [wireframe, setWireframe] = useState(true);

  // Glass token state
  const [blurPx, setBlurPx] = useState(12);
  const [radiusPx, setRadiusPx] = useState(16);
  const [copied, setCopied] = useState(false);

  // XP state
  const [completedSim, setCompletedSim] = useState(['q1', 'q3']);

  const markLabUsed = () => awardAction('lab_tinkerer');

  const generatedCss = `.card-hud {\n  backdrop-filter: blur(${blurPx}px);\n  border-radius: ${radiusPx}px;\n  border: 1px solid rgba(148, 163, 184, 0.2);\n}`;

  const handleCopy = async () => {
    markLabUsed();
    try {
      await navigator.clipboard.writeText(generatedCss);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const toggleSimQuest = (id) => {
    markLabUsed();
    setCompletedSim((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const simXp = MOCK_QUESTS.reduce(
    (sum, q) => (completedSim.includes(q.id) ? sum + q.xp : sum),
    0
  );
  const simLevel = Math.floor(simXp / 200) + 1;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div>
          <p className="text-[11px] font-mono text-blue-400 uppercase tracking-widest">
            Interactive Sandbox
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-white mt-0.5">
            Eksperimen UI &amp; 3D Ringkas
          </h2>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-slate-900/60 border border-slate-800">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            const active = activeModule === mod.id;
            return (
              <button
                key={mod.id}
                onClick={() => {
                  setActiveModule(mod.id);
                  markLabUsed();
                }}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon size={14} /> {mod.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D MESH */}
      {activeModule === '3d' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 h-[380px] rounded-2xl bg-slate-900/40 border border-slate-800/80 overflow-hidden relative">
            <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md bg-slate-950/75 border border-slate-800 text-[10px] font-mono text-slate-300">
              Drag to orbit
            </span>
            <Canvas camera={{ position: [0, 0, 4.4], fov: 45 }}>
              <ambientLight intensity={0.75} />
              <pointLight position={[6, 6, 6]} intensity={1.5} />
              <CyberCoreMesh color={coreColor} speed={spinSpeed} wireframe={wireframe} />
              <OrbitControls enablePan={false} />
            </Canvas>
          </div>

          <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-5">
            <h3 className="text-sm font-semibold text-white">Kontrol Parameter</h3>

            <div className="space-y-2">
              <p className="text-[11px] font-mono text-slate-400">Accent Color</p>
              <div className="flex gap-2">
                {ACCENTS.map((accent) => (
                  <button
                    key={accent.hex}
                    onClick={() => {
                      setCoreColor(accent.hex);
                      markLabUsed();
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                      coreColor === accent.hex
                        ? 'border-blue-500 text-white bg-blue-500/15'
                        : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    {accent.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>Speed</span>
                <span>{spinSpeed.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0"
                max="2.5"
                step="0.2"
                value={spinSpeed}
                onChange={(e) => {
                  setSpinSpeed(Number(e.target.value));
                  markLabUsed();
                }}
                className="w-full accent-blue-500"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
              <span className="text-xs text-slate-300">Wireframe</span>
              <button
                onClick={() => {
                  setWireframe((w) => !w);
                  markLabUsed();
                }}
                className={`px-3 py-1 rounded-md text-[11px] font-mono ${
                  wireframe ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {wireframe ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GLASS TOKENS */}
      {activeModule === 'glass' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-8 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center justify-center min-h-[300px] relative overflow-hidden">
            <div className="absolute w-32 h-32 rounded-full bg-blue-500/30 blur-3xl" />
            <div
              className="relative z-10 p-6 w-full max-w-xs bg-slate-900/50 border border-slate-700/60 space-y-2"
              style={{
                backdropFilter: `blur(${blurPx}px)`,
                borderRadius: `${radiusPx}px`,
              }}
            >
              <p className="text-[10px] font-mono text-blue-400 uppercase">Preview Card</p>
              <h3 className="text-base font-semibold text-white">Minimalist Surface</h3>
              <p className="text-xs text-slate-300">
                Token glassmorphism bersih dengan kontras terjaga.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>Blur</span>
                <span>{blurPx}px</span>
              </div>
              <input
                type="range"
                min="0"
                max="28"
                value={blurPx}
                onChange={(e) => {
                  setBlurPx(Number(e.target.value));
                  markLabUsed();
                }}
                className="w-full accent-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>Radius</span>
                <span>{radiusPx}px</span>
              </div>
              <input
                type="range"
                min="4"
                max="32"
                value={radiusPx}
                onChange={(e) => {
                  setRadiusPx(Number(e.target.value));
                  markLabUsed();
                }}
                className="w-full accent-blue-500"
              />
            </div>

            <div className="relative">
              <pre className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto">
                {generatedCss}
              </pre>
              <button
                onClick={handleCopy}
                className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-medium flex items-center gap-1"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* XP STATE SIMULATOR */}
      {activeModule === 'sim' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-2.5">
            {MOCK_QUESTS.map((q) => {
              const active = completedSim.includes(q.id);
              return (
                <button
                  key={q.id}
                  onClick={() => toggleSimQuest(q.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border text-left text-xs transition-colors ${
                    active
                      ? 'bg-blue-500/10 border-blue-500/40 text-white'
                      : 'bg-slate-950/40 border-slate-800 text-slate-400'
                  }`}
                >
                  <span className="font-medium">{q.name}</span>
                  <span className="font-mono text-blue-400">
                    {active ? `✓ +${q.xp}` : `+${q.xp} XP`}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Simulated Rank</span>
              <span className="font-mono font-semibold text-blue-400">
                Lv.{simLevel} · {simXp} XP
              </span>
            </div>
            <pre className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-300 overflow-x-auto">
              {JSON.stringify(
                { level: simLevel, totalXp: simXp, completed: completedSim },
                null,
                2
              )}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default LabSandbox;
