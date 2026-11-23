import React from 'react';
import { PORTFOLIO_INFO, TIMELINE, SKILLS, TOOLS } from '../data/portfolioData';

export default function AboutMe() {
  return (
    <section
      id="about"
      className="relative w-full px-margin-mobile md:px-margin py-space-xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
        {/* Left Column: Artist Bio Portrait & Experience Rail */}
        <div className="lg:col-span-5 flex flex-col gap-space-lg">
          <div className="relative rounded-2xl overflow-hidden bg-surface-container border border-surface-container-high/70 shadow-xl">
            {/* Portrait Image Container */}
            <div className="relative w-full aspect-square overflow-hidden bg-surface-container-lowest">
              <img
                src={PORTFOLIO_INFO.avatarImg}
                alt="Aoyama Yuki Anime Artist Self Portrait"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"></div>
            </div>

            {/* Profile Info Overlay */}
            <div className="p-space-lg -mt-12 relative z-10 flex flex-col">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-mono">
                ABOUT THE ARTIST
              </span>
              <h3 className="font-headline-md text-2xl font-bold text-on-surface mt-1">
                {PORTFOLIO_INFO.nameZh} ({PORTFOLIO_INFO.brand})
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 leading-relaxed">
                {PORTFOLIO_INFO.shortBio}
              </p>

              {/* Mini Experience Timeline */}
              <div className="mt-space-md pt-space-md space-y-4 border-t border-surface-container-high/50">
                {TIMELINE.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span
                      className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 shadow-[0_0_8px] ${
                        item.color === 'primary'
                          ? 'bg-primary shadow-[#d0bcff]'
                          : item.color === 'secondary'
                          ? 'bg-secondary shadow-[#ffb0cd]'
                          : 'bg-outline shadow-[#958ea0]'
                      }`}
                    ></span>
                    <div className="flex flex-col">
                      <span className="font-title-md text-sm font-semibold text-on-surface">
                        {item.period}
                      </span>
                      <span className="font-body-sm text-xs font-medium text-primary mt-0.5">
                        {item.role}
                      </span>
                      <span className="font-body-sm text-xs text-on-surface-variant mt-0.5">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Bio Narrative, Skills Matrix & Hardware Tools */}
        <div className="lg:col-span-7 flex flex-col gap-space-lg">
          {/* Bio Narrative Card */}
          <div className="p-space-xl rounded-2xl bg-surface-container border border-surface-container-high/70 flex flex-col shadow-md">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">
                person_heart
              </span>
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest font-mono font-semibold">
                CREATIVE PHILOSOPHY
              </span>
            </div>
            <h2 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface">
              Hi! I'm Aoyama Yuki, a passionate 2D Artist & Character Designer.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-4 leading-relaxed">
              {PORTFOLIO_INFO.bio}
            </p>
          </div>

          {/* Professional Skills Matrix */}
          <div className="p-space-xl rounded-2xl bg-surface-container border border-surface-container-high/70 flex flex-col shadow-md">
            <div className="flex items-center justify-between mb-space-md">
              <h3 className="font-headline-sm text-xl font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">speed</span>
                <span>Professional Skills Matrix</span>
              </h3>
              <span className="text-label-sm font-label-sm text-outline font-mono">
                VERIFIED PROFICIENCY
              </span>
            </div>

            <div className="space-y-space-md">
              {SKILLS.map((skill, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex justify-between items-center font-label-md text-label-md">
                    <div>
                      <span className="text-on-surface font-medium">{skill.name}</span>
                      <span className="text-xs text-on-surface-variant hidden sm:inline ml-2">
                        • {skill.desc}
                      </span>
                    </div>
                    <span
                      className={`font-bold font-mono ${
                        idx % 2 === 0 ? 'text-primary' : 'text-secondary'
                      }`}
                    >
                      {skill.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${skill.gradient} rounded-full transition-all duration-1000 shadow-[0_0_8px_rgba(208,188,255,0.6)]`}
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Software & Hardware Tools Badges Grid */}
          <div className="p-space-lg rounded-2xl bg-surface-container border border-surface-container-high/70 flex flex-col gap-space-sm shadow-md">
            <span className="font-label-sm text-label-sm text-outline uppercase tracking-wider font-mono">
              CREATIVE PRODUCTION GEAR & SOFTWARE
            </span>
            <div className="flex flex-wrap gap-2.5">
              {TOOLS.map((tool, idx) => (
                <div
                  key={idx}
                  className="px-space-md py-2 rounded-xl bg-surface-container-high border border-surface-container-highest/60 flex items-center gap-2 hover:scale-[1.03] hover:border-primary/50 transition-all cursor-default"
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      tool.type === 'primary' ? 'text-primary' : 'text-secondary'
                    }`}
                  >
                    {tool.icon}
                  </span>
                  <span className="font-label-md text-label-md text-on-surface font-medium">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
