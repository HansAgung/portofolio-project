import React, { useState } from 'react';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';
import SecretAdminModal from './SecretAdminModal';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [clickCount, setClickCount] = useState(0);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  const handleSecretClick = () => {
    const next = clickCount + 1;
    if (next >= 2) {
      setIsAdminOpen(true);
      setClickCount(0);
    } else {
      setClickCount(next);
      setTimeout(() => setClickCount(0), 1200);
    }
  };

  return (
    <footer className="w-full border-t border-black/10 dark:border-white/10 bg-[#fafafa] dark:bg-[#0a0a0a] transition-colors">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <button
            type="button"
            onDoubleClick={() => setIsAdminOpen(true)}
            onClick={handleSecretClick}
            className="text-xs font-semibold tracking-[0.15em] uppercase text-neutral-950 dark:text-white cursor-default select-none"
          >
            Hans<span className="text-neutral-400 dark:text-neutral-500">.Dev</span>
          </button>
          <p className="text-[11px] font-mono text-neutral-500">
            © {currentYear} Hans.Dev — Indonesia
          </p>
        </div>

        <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
          Available for select projects
        </div>

        <div className="flex items-center gap-5">
          {[
            { icon: <Github size={16} />, link: 'https://github.com', label: 'GitHub' },
            { icon: <Linkedin size={16} />, link: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: <Instagram size={16} />, link: 'https://instagram.com', label: 'Instagram' },
            { icon: <Mail size={16} />, link: 'mailto:hans.dev.contact@gmail.com', label: 'Email' },
          ].map((social) => (
            <a
              key={social.label}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
      <SecretAdminModal isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />
    </footer>
  );
};

export default Footer;
