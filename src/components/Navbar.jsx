import React, { useState, useEffect } from 'react';
import { PORTFOLIO_INFO } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'works', label: 'Featured Works' },
    { id: 'about', label: 'About Me' },
    { id: 'contact', label: 'Commission & Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-surface/90 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] border-b border-surface-container-high/50'
          : 'bg-surface/75 backdrop-blur-md'
      }`}
    >
      <div className="h-20 w-full px-margin-mobile md:px-margin flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-space-sm group">
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center shadow-[0_0_12px_rgba(255,176,205,0.35)] group-hover:shadow-[0_0_24px_rgba(255,176,205,0.65)] group-hover:scale-105 transition-all">
            <span className="material-symbols-outlined text-secondary text-[22px]">filter_vintage</span>
          </div>
          <div className="flex flex-col">
            <span className="font-title-md text-title-md text-on-surface tracking-tight group-hover:text-primary transition-colors font-bold">
              {PORTFOLIO_INFO.brand}
            </span>
            <span className="font-label-sm text-label-sm text-secondary tracking-widest">
              {PORTFOLIO_INFO.nameZh} / {PORTFOLIO_INFO.subTitle}
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1.5 p-1.5 bg-surface-container-lowest/80 border border-surface-container-high/40 rounded-xl shadow-inner">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-space-md py-space-xs font-label-md text-label-md rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container font-semibold shadow-[0_0_16px_rgba(160,120,255,0.4)]'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-space-md">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-space-xs px-space-lg py-space-xs font-label-md text-label-md rounded-full bg-secondary-container text-on-secondary-container shadow-[0_0_18px_rgba(255,176,205,0.35)] hover:shadow-[0_0_28px_rgba(255,176,205,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>委託洽詢 / Commission</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>

          {/* User Icon Badge */}
          <div className="w-9 h-9 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(208,188,255,0.3)]">
            <span className="material-symbols-outlined text-primary text-[20px]">person</span>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-surface-container text-on-surface hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-[24px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-margin-mobile pb-6 pt-2 bg-surface-container-lowest/95 backdrop-blur-2xl border-b border-surface-container-high/60 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl font-label-md text-label-md transition-all ${
                  activeSection === link.id
                    ? 'bg-primary-container text-on-primary-container font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-secondary-container text-on-secondary-container font-label-md text-label-md shadow-md text-center"
            >
              <span>委託洽詢 / Commission</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
