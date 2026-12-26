import React, { useState } from 'react';
import {
  Star,
  Copy,
  Check,
  Download,
  Mail,
  Github,
  Linkedin,
  Calendar,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { reviewsData } from '../../../data/reviewsData';
import { hireProfile } from '../../../data/hireData';
import { useGameHUD } from '../../../hooks/useGameHUD';

const ROLE_FILTERS = ['All', 'Client', 'Engineering Lead', 'Teammate'];

const CollaborationHub = () => {
  const { awardAction } = useGameHUD();
  const [roleFilter, setRoleFilter] = useState('All');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(hireProfile.meetingSlots[0].id);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const filteredReviews =
    roleFilter === 'All'
      ? reviewsData
      : reviewsData.filter((r) => r.group === roleFilter);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(hireProfile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1600);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleDownloadCv = () => {
    const cvContent = [
      `${hireProfile.fullName}`,
      `==================================================`,
      `Headline : ${hireProfile.cvSummary.headline}`,
      `Status   : ${hireProfile.availability}`,
      `Location : ${hireProfile.location}`,
      `Email    : ${hireProfile.email}`,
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;
    awardAction('guild_messenger');
    setSubmitted(true);
  };

  const activeSlotObj = hireProfile.meetingSlots.find((s) => s.id === selectedSlot);
  const mailtoHref = `mailto:${hireProfile.email}?subject=${encodeURIComponent(
    `[Collaboration] Inquiry from ${formState.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Halo Hans,\n\nSlot Diskusi: ${activeSlotObj?.day} (${activeSlotObj?.time})\n\nPesan:\n${formState.message}`
  )}`;

  return (
    <div className="space-y-24">
      {/* 1. PARTY REVIEWS (TESTIMONIALS) */}
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
          <div>
            <p className="text-[11px] font-mono text-blue-400 uppercase tracking-widest">
              Party Reviews · 5.0 / 5.0
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white mt-1">
              Testimoni Kolaborasi
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {ROLE_FILTERS.map((role) => (
              <button
                key={role}
                onClick={() => setRoleFilter(role)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-medium border transition-colors ${
                  roleFilter === role
                    ? 'bg-blue-600 border-blue-500 text-white'
                    : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredReviews.map((item) => (
            <article
              key={item.id}
              className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-400">{item.group}</span>
                  <span className="text-emerald-400">{item.impact}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold text-white">{item.name}</p>
                  <p className="text-[11px] text-slate-400">
                    {item.role} · {item.company}
                  </p>
                </div>
                <div className="flex text-amber-400 shrink-0">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={11} fill="currentColor" />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 2. QUICK HIRE & CONTACT */}
      <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {hireProfile.availability}
            </div>
            <h2 className="text-2xl font-bold text-white">Direct Contact &amp; CV</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              {hireProfile.location} · Respon rata-rata {hireProfile.responseTime}. Cocok untuk kebutuhan full-time hiring maupun proyek freelance.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-950/50 border border-slate-800">
              <div className="flex items-center gap-2 truncate">
                <Mail size={14} className="text-blue-400 shrink-0" />
                <span className="text-xs font-mono text-slate-200 truncate">
                  {hireProfile.email}
                </span>
              </div>
              <button
                onClick={handleCopyEmail}
                className="px-2.5 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-medium flex items-center gap-1 shrink-0"
              >
                {copiedEmail ? <Check size={11} /> : <Copy size={11} />}
                {copiedEmail ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={handleDownloadCv}
                className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center justify-center gap-1.5"
              >
                <Download size={14} /> CV
              </button>
              <a
                href={hireProfile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl border border-slate-800 hover:border-slate-700 text-xs font-medium text-slate-300 hover:text-white flex items-center justify-center gap-1.5"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href={hireProfile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl border border-slate-800 hover:border-slate-700 text-xs font-medium text-slate-300 hover:text-white flex items-center justify-center gap-1.5"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 space-y-5">
          <div className="space-y-2">
            <label className="text-[11px] font-mono text-slate-400 uppercase flex items-center gap-1.5">
              <Calendar size={13} /> Preferensi Jadwal Diskusi
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {hireProfile.meetingSlots.map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setSelectedSlot(slot.id)}
                  className={`p-3 rounded-xl border text-left transition-colors ${
                    selectedSlot === slot.id
                      ? 'bg-blue-600/15 border-blue-500 text-white'
                      : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <p className="text-xs font-semibold">{slot.day}</p>
                  <p className="text-[11px] font-mono text-blue-400 mt-0.5">{slot.time}</p>
                </button>
              ))}
            </div>
          </div>

          {submitted ? (
            <div className="p-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold">
                <CheckCircle2 size={18} /> Pesan siap dikirim (+80 XP)
              </div>
              <p className="text-xs text-slate-300">
                Klik tombol di bawah untuk melanjutkan pengiriman via aplikasi email Anda.
              </p>
              <div className="flex gap-2">
                <a
                  href={mailtoHref}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium"
                >
                  Buka Email Client
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: '', email: '', message: '' });
                  }}
                  className="px-4 py-2 rounded-lg border border-slate-700 text-xs text-slate-300"
                >
                  Reset
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Nama / Perusahaan"
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/50 border border-slate-800 focus:border-blue-500 outline-none text-xs text-white placeholder:text-slate-500"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Aktif"
                  value={formState.email}
                  onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/50 border border-slate-800 focus:border-blue-500 outline-none text-xs text-white placeholder:text-slate-500"
                />
              </div>
              <textarea
                rows="3"
                required
                placeholder="Ceritakan role, kebutuhan proyek, atau pertanyaan Anda..."
                value={formState.message}
                onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/50 border border-slate-800 focus:border-blue-500 outline-none text-xs text-white placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Send size={14} /> Kirim Pesan Cepat
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default CollaborationHub;
