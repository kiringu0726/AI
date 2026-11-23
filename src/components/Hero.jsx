import React from 'react';
import { PORTFOLIO_INFO } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden px-margin-mobile md:px-margin pt-6 pb-space-xl"
    >
      {/* Ambient Arcane Glow Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/10 blur-[130px] animate-pulse-glow"></div>
      <div className="pointer-events-none absolute top-1/2 -right-32 w-[32rem] h-[32rem] rounded-full bg-secondary/10 blur-[150px] animate-pulse-glow"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center relative z-10">
        {/* Left Column: Bio & Intros */}
        <div className="lg:col-span-7 flex flex-col gap-space-md">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 self-start px-space-md py-1 rounded-full bg-surface-container-high/80 backdrop-blur-md border border-primary/20 shadow-[0_0_12px_rgba(208,188,255,0.15)]">
            <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#ffb0cd] animate-ping"></span>
            <span className="font-label-sm text-label-sm text-secondary tracking-widest uppercase font-semibold">
              ANIME ART PORTFOLIO // 個人 2D 創作作品集
            </span>
          </div>

          {/* Name & Titles */}
          <div className="flex flex-col">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-on-surface tracking-tight font-bold">
              {PORTFOLIO_INFO.brand}{' '}
              <span className="text-primary font-headline-lg text-2xl sm:text-3xl block md:inline font-normal">
                ({PORTFOLIO_INFO.nameZh})
              </span>
            </h1>

            {/* Speciality Badges */}
            <div className="flex flex-wrap gap-2 mt-3.5">
              {PORTFOLIO_INFO.roles.map((role, idx) => (
                <span
                  key={idx}
                  className={`px-space-md py-1 rounded-lg font-label-md text-label-md border border-surface-container-highest/60 transition-all hover:scale-105 ${
                    idx === 0
                      ? 'bg-surface-container-high text-primary shadow-[0_0_10px_rgba(208,188,255,0.15)]'
                      : idx === 1
                      ? 'bg-surface-container-high text-secondary shadow-[0_0_10px_rgba(255,176,205,0.15)]'
                      : 'bg-surface-container-high text-on-surface'
                  }`}
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          {/* Slogan */}
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
            <span className="text-on-surface font-semibold block mb-1">
              {PORTFOLIO_INFO.sloganEn}
            </span>
            {PORTFOLIO_INFO.sloganZh}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-space-md pt-2">
            <a
              href="#works"
              className="inline-flex items-center gap-space-xs px-space-xl py-space-sm rounded-full bg-gradient-to-r from-primary-container to-secondary-container text-on-surface font-label-lg text-label-lg shadow-[0_0_24px_rgba(160,120,255,0.45)] hover:shadow-[0_0_36px_rgba(255,176,205,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">explore</span>
              <span>Explore My Works (探索精選作品)</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-space-xs px-space-lg py-space-sm rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg border border-surface-container-highest hover:bg-surface-container-highest hover:text-secondary shadow-[0_0_16px_rgba(255,176,205,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
              <span>Contact Me (委託合作)</span>
            </a>
          </div>

          {/* Quick Stats Bento Strip */}
          <div className="grid grid-cols-3 gap-space-sm max-w-lg mt-space-md pt-space-sm">
            {PORTFOLIO_INFO.stats.map((stat, i) => (
              <div
                key={i}
                className="p-space-md rounded-xl bg-surface-container-low/80 border border-surface-container-high/60 flex flex-col shadow-sm transition-transform hover:-translate-y-1"
              >
                <span
                  className={`font-headline-md text-2xl font-bold ${
                    i === 0
                      ? 'text-primary'
                      : i === 1
                      ? 'text-secondary'
                      : 'text-on-surface'
                  }`}
                >
                  {stat.value}
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Hero Artwork / HUD */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          {/* Decorative Cyber HUD Ring */}
          <div className="absolute inset-0 m-auto w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-primary-container/20 to-secondary-container/25 blur-3xl pointer-events-none animate-pulse-glow"></div>

          <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden bg-surface-container border border-primary/20 shadow-[0_0_40px_rgba(160,120,255,0.28)] group">
            <img
              src={PORTFOLIO_INFO.avatarImg}
              alt="Aoyama Yuki Cyberpunk Digital Artist Avatar"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Bottom HUD Card Overlay */}
            <div className="absolute inset-x-3 bottom-3 p-space-md rounded-2xl bg-surface-container-lowest/85 backdrop-blur-md border border-surface-container-high/80 shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary-container flex items-center justify-center shadow-[0_0_12px_rgba(255,176,205,0.4)]">
                  <span className="material-symbols-outlined text-secondary text-[22px]">draw</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-title-md text-title-md text-on-surface font-semibold">
                    Digital Stylus Active
                  </span>
                  <span className="font-label-sm text-label-sm text-secondary tracking-wider font-mono">
                    READY FOR COMMS // 2026
                  </span>
                </div>
              </div>
              <span className="w-3 h-3 rounded-full bg-primary animate-ping"></span>
            </div>

            {/* Top-Left Floating Badge */}
            <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-surface-container-high/90 backdrop-blur-md text-primary font-label-sm text-label-sm flex items-center gap-1.5 border border-primary/30 shadow-[0_0_12px_rgba(208,188,255,0.2)]">
              <span className="material-symbols-outlined text-[14px]">auto_awesome</span>
              <span>GENRE: ANIME / CYBER ARCANE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
