import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Footer from '../../../components/Footer';
import { forumData } from '../../../data/forumData';

const ForumIlmu = () => {
  const [selectedId, setSelectedId] = useState(forumData[0]?.id || '');
  const activeNote = forumData.find((n) => n.id === selectedId) || forumData[0];

  return (
    <div className="bg-[#fafafa] dark:bg-[#0a0a0a] min-h-screen text-neutral-950 dark:text-[#fafafa] flex flex-col pt-16 transition-colors">
      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-20 space-y-14">
        <div className="space-y-4 border-b border-black/10 dark:border-white/10 pb-10">
          <Link
            to="/IlmuDaging"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
          >
            <ArrowLeft size={14} /> Back to Insights
          </Link>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">
            Forum Ilmu
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xl">
            Arsip catatan teknis, pola arsitektur, dan pembelajaran dari proyek nyata.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-2">
            {forumData.map((note) => {
              const active = note.id === activeNote?.id;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setSelectedId(note.id)}
                  className={`w-full text-left px-4 py-3 border transition-colors ${active
                      ? 'border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black'
                      : 'border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-400 hover:border-black/40 dark:hover:border-white/40'
                    }`}
                >
                  <span className="block text-[10px] font-mono uppercase opacity-70">
                    {note.category}
                  </span>
                  <span className="block text-sm font-medium mt-0.5">{note.title}</span>
                </button>
              );
            })}
          </div>

          {activeNote && (
            <div className="md:col-span-8 border border-black/10 dark:border-white/10 bg-white dark:bg-transparent p-8 space-y-5">
              <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                <span className="uppercase">{activeNote.category}</span>
                <span>{activeNote.date}</span>
              </div>

              {activeNote.image && (
                <div className="aspect-video w-full overflow-hidden border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900">
                  <img
                    src={activeNote.image}
                    alt={activeNote.title}
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
              )}

              <h2 className="text-2xl font-semibold text-neutral-950 dark:text-white">
                {activeNote.title}
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {activeNote.summary}
              </p>

              {activeNote.link && (
                <div className="pt-2">
                  <a
                    href={activeNote.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-950 dark:text-white hover:underline underline-offset-4"
                  >
                    Read Detail <ArrowUpRight size={14} />
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ForumIlmu;
