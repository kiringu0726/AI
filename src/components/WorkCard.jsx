import React from 'react';

export default function WorkCard({ artwork, onInspect }) {
  return (
    <div
      className={`art-card ${artwork.colSpan} flex flex-col rounded-2xl bg-surface-container border border-surface-container-high/60 overflow-hidden group shadow-md hover:shadow-[0_0_35px_rgba(160,120,255,0.3)] hover:border-primary/50 transition-all duration-300`}
    >
      {/* Artwork Cover Container */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-container-lowest">
        <img
          src={artwork.coverImg}
          alt={artwork.title}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Category Pill Tag */}
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-secondary-container/90 backdrop-blur-md text-on-secondary-container font-label-sm text-label-sm font-semibold shadow-md border border-secondary/30">
          {artwork.category}
        </div>

        {/* Inspect Action Button */}
        <button
          onClick={() => onInspect(artwork)}
          className="absolute bottom-4 right-4 px-space-md py-1.5 rounded-full bg-surface-container-lowest/90 backdrop-blur-md text-secondary font-label-sm text-label-sm flex items-center gap-1.5 border border-secondary/40 shadow-[0_0_16px_rgba(255,176,205,0.35)] hover:scale-105 hover:bg-secondary-container hover:text-on-secondary-container active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-[16px]">visibility</span>
          <span>查看設計解析 / Inspect</span>
        </button>
      </div>

      {/* Card Content & Metadata */}
      <div className="p-space-lg flex flex-1 flex-col justify-between gap-space-xs">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3
              onClick={() => onInspect(artwork)}
              className="font-headline-sm text-lg sm:text-xl font-semibold text-on-surface group-hover:text-primary transition-colors cursor-pointer"
            >
              {artwork.title}{' '}
              <span className="text-sm font-normal text-on-surface-variant">
                ({artwork.titleZh})
              </span>
            </h3>
            <span className="text-label-sm font-label-sm text-outline shrink-0 font-mono">
              {artwork.date}
            </span>
          </div>

          <p className="font-body-md text-body-md text-on-surface-variant mt-2 leading-relaxed">
            {artwork.shortDesc}
          </p>
        </div>

        {/* Tools Badges */}
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-2 border-t border-surface-container-high/40">
          {artwork.tools.map((tool, idx) => (
            <span
              key={idx}
              className={`px-2.5 py-0.5 rounded-md font-label-sm text-label-sm ${
                idx % 2 === 0
                  ? 'bg-surface-container-high text-primary border border-primary/20'
                  : 'bg-surface-container-high text-secondary border border-secondary/20'
              }`}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
