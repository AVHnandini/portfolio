import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleNavScroll = (e, targetId) => {
    e.preventDefault();
    const el = document.getElementById(targetId);
    if (el) {
      const offsetTop = el.offsetTop - 90;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="py-12 border-t border-slate-200/40 dark:border-slate-800/40 px-6 md:px-12 relative overflow-hidden bg-white/30 dark:bg-slate-950/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Signature */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <span className="font-bold tracking-wider text-slate-800 dark:text-white font-heading text-lg">
            NANDINI<span className="text-blue-500">.</span>
          </span>
          <span className="text-xs text-slate-400 dark:text-slate-450 font-sans flex items-center gap-1 mt-1 justify-center md:justify-start">
            Designed & Built with <Heart size={10} className="text-rose-500 fill-rose-500 animate-pulse" /> © {currentYear}
          </span>
        </div>

        {/* Navigation list */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {[
            { name: 'Home', target: 'home' },
            { name: 'About', target: 'about' },
            { name: 'Skills', target: 'skills' },
            { name: 'Projects', target: 'projects' },
            { name: 'Achievements', target: 'achievements' },
            { name: 'Certifications', target: 'certifications' },
          ].map((item, idx) => (
            <a
              key={idx}
              href={`#${item.target}`}
              onClick={(e) => handleNavScroll(e, item.target)}
              className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 font-sans transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
