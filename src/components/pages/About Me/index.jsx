import React from 'react';
import Footer from '../../../components/Footer';
import { certificateData } from '../../../data/certificates';

const TIMELINE = [
  {
    period: '2019 — 2021',
    category: 'Education',
    title: 'University Chapter',
    description:
      'Memfokuskan fondasi pada algoritma, basis data, dan pengembangan web dasar. Membangun sistem enterprise pertama.',
    stack: ['SQL', 'PHP', 'Laravel', 'Data Structures'],
  },
  {
    period: '2021 — 2023',
    category: 'Engineering',
    title: 'Full-Stack Development',
    description:
      'Merancang aplikasi web modern dengan arsitektur terstruktur, API yang terukur, dan antarmuka responsif.',
    stack: ['React', 'Node.js', 'Tailwind CSS', 'REST API'],
  },
  {
    period: '2023 — Present',
    category: 'Architecture',
    title: 'System & Product Craft',
    description:
      'Mengembangkan solusi end-to-end dengan fokus pada kesederhanaan, performa, dan keandalan jangka panjang.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'CI/CD'],
  },
];

const AboutMePage = () => {
  return (
    <div className="bg-[#fafafa] dark:bg-[#0a0a0a] min-h-screen text-neutral-950 dark:text-[#fafafa] flex flex-col pt-16 transition-colors">
      <main className="flex-grow max-w-6xl mx-auto w-full px-6 py-20 space-y-24">
        {/* Header & Bio */}
        <section className="space-y-6 border-b border-black/10 dark:border-white/10 pb-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
            About
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-950 dark:text-white max-w-3xl">
            Hans — Software Engineer &amp; System Designer.
          </h1>
          <p className="text-base text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
            Saya percaya perangkat lunak yang baik bekerja seperti instrumen presisi: tidak
            berisik, terstruktur dengan jelas, dan setiap komponennya memiliki tujuan.
          </p>
        </section>

        {/* Experience Timeline */}
        <section className="space-y-10">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
              01 / Journey
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white mt-2">
              Experience &amp; Education
            </h2>
          </div>

          <div className="divide-y divide-black/10 dark:divide-white/10 border-t border-b border-black/10 dark:border-white/10">
            {TIMELINE.map((item, idx) => (
              <div
                key={idx}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-3 space-y-1">
                  <span className="block text-xs font-mono text-neutral-500">{item.period}</span>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                    {item.category}
                  </span>
                </div>

                <div className="md:col-span-9 space-y-3">
                  <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono uppercase px-2.5 py-0.5 border border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certificates */}
        {certificateData && certificateData.length > 0 && (
          <section className="space-y-10">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-neutral-500">
                02 / Credentials
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white mt-2">
                Certificates
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificateData.map((cert, idx) => (
                <div
                  key={cert.id || idx}
                  className="border border-black/10 dark:border-white/10 bg-white dark:bg-transparent p-6 space-y-3"
                >
                  {cert.image && (
                    <div className="aspect-video w-full overflow-hidden border border-black/10 dark:border-white/10 bg-neutral-100 dark:bg-neutral-900">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-cover grayscale"
                      />
                    </div>
                  )}
                  <span className="block text-[11px] font-mono text-neutral-500">
                    {cert.year || cert.date || String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-base font-semibold text-neutral-950 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-neutral-500 uppercase">
                    {cert.issuer || cert.organizer}
                  </p>
                  {cert.description && (
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default AboutMePage;
