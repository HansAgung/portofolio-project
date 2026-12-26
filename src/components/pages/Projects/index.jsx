import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../../data/projectData';
import Footer from '../../../components/Footer';

const ProjectsPage = () => {
  const categories = ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#fafafa] dark:bg-[#0a0a0a] min-h-screen text-neutral-950 dark:text-[#fafafa] flex flex-col pt-16 transition-colors">
      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-20 space-y-14">
        {/* Header */}
        <div className="space-y-4 border-b border-black/10 dark:border-white/10 pb-10">
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
            Archive
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white">
            Selected Projects
          </h1>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xl">
            Kumpulan studi kasus, arsitektur aplikasi, dan implementasi sistem yang telah dibangun.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 text-xs font-mono uppercase tracking-wider border transition-colors ${
                  active
                    ? 'bg-neutral-950 text-white border-neutral-950 dark:bg-white dark:text-black dark:border-white'
                    : 'bg-transparent text-neutral-600 dark:text-neutral-400 border-black/15 dark:border-white/15 hover:border-black/40 dark:hover:border-white/40 hover:text-neutral-950 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((proj, idx) => {
            const stack = proj.techStack || proj.tech || proj.tags || [];
            return (
              <article
                key={proj.id || idx}
                className="border border-black/10 dark:border-white/10 bg-white dark:bg-transparent p-6 flex flex-col justify-between space-y-6 hover:border-black/30 dark:hover:border-white/30 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500">
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                    <span className="uppercase">{proj.category}</span>
                  </div>

                  {proj.image && (
                    <div className="aspect-video w-full overflow-hidden border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover grayscale"
                      />
                    </div>
                  )}

                  <h2 className="text-xl font-semibold text-neutral-950 dark:text-white">
                    {proj.title}
                  </h2>

                  {(proj.status || proj.date || proj.difficulty) && (
                    <div className="flex flex-wrap gap-3 text-[11px] font-mono text-neutral-500">
                      {proj.status && <span>STATUS: {proj.status}</span>}
                      {proj.difficulty && <span>LEVEL: {proj.difficulty}</span>}
                      {proj.date && <span>DATE: {proj.date}</span>}
                    </div>
                  )}

                  {(proj.description || proj.desc) && (
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {proj.description || proj.desc}
                    </p>
                  )}
                </div>

                <div className="space-y-4 pt-4 border-t border-black/10 dark:border-white/10">
                  {stack.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {stack.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] font-mono uppercase px-2 py-0.5 border border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-4">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-950 dark:text-white hover:underline underline-offset-4"
                      >
                        GitHub <ArrowUpRight size={14} />
                      </a>
                    )}
                    {proj.figmaUrl && (
                      <a
                        href={proj.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-950 dark:text-white hover:underline underline-offset-4"
                      >
                        Figma <ArrowUpRight size={14} />
                      </a>
                    )}
                    {proj.link && (
                      <a
                        href={proj.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-neutral-950 dark:text-white hover:underline underline-offset-4"
                      >
                        Live <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProjectsPage;
