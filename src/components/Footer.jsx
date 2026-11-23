import React from 'react';
import { PORTFOLIO_INFO, SOCIAL_LINKS } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 w-full bg-surface-container-lowest border-t border-surface-container-high/40 mt-space-xl">
      <div className="w-full px-margin-mobile md:px-margin py-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg">
        {/* Left: Brand & Copyright */}
        <div className="flex flex-col items-center md:items-start gap-space-xs">
          <div className="flex items-center gap-space-sm">
            <span className="material-symbols-outlined text-secondary text-[22px]">
              filter_vintage
            </span>
            <span className="font-title-md text-title-md text-on-surface font-bold">
              {PORTFOLIO_INFO.brand} / {PORTFOLIO_INFO.nameZh}
            </span>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant font-mono">
            © 2026 {PORTFOLIO_INFO.brand}. All Rights Reserved.
          </p>
        </div>

        {/* Center: Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-space-lg text-on-surface-variant font-label-md text-label-md">
          {SOCIAL_LINKS.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              className="flex items-center gap-space-xs hover:text-secondary transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">
                {link.icon}
              </span>
              <span>{link.name.split(' (')[0]}</span>
            </a>
          ))}
        </div>

        {/* Right: Back to Top */}
        <div className="flex items-center">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm hover:bg-surface-container-highest hover:text-primary border border-surface-container-highest/60 transition-all shadow-[0_0_12px_rgba(208,188,255,0.15)] active:scale-95"
          >
            <span className="material-symbols-outlined text-[16px]">north</span>
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
