import React, { useState } from 'react';
import { ARTWORKS, CATEGORIES } from '../data/portfolioData';
import WorkCard from './WorkCard';

export default function FeaturedWorks({ onInspectArtwork }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredWorks = ARTWORKS.filter((work) => {
    if (activeFilter === 'all') return true;
    return work.categoryId === activeFilter;
  });

  const getCategoryCount = (catId) => {
    if (catId === 'all') return ARTWORKS.length;
    return ARTWORKS.filter((w) => w.categoryId === catId).length;
  };

  return (
    <section
      id="works"
      className="relative w-full px-margin-mobile md:px-margin py-space-xl mt-space-lg bg-surface-container-low/40 border-y border-surface-container-high/30"
    >
      <div className="flex flex-col gap-space-lg">
        {/* Section Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-label-sm text-label-sm text-secondary tracking-widest font-semibold uppercase">
                02 / 精選 2D 創作展示
              </span>
              <span className="w-10 h-[2px] bg-secondary/60"></span>
            </div>
            <h2 className="font-headline-lg text-2xl sm:text-3xl text-on-surface mt-1 font-bold">
              Featured Artworks & Projects
            </h2>
          </div>

          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-surface-container-lowest border border-surface-container-high/50">
            {CATEGORIES.map((cat) => {
              const count = getCategoryCount(cat.id);
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`px-space-md py-1.5 rounded-lg font-label-md text-label-md transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-secondary text-on-secondary shadow-[0_0_14px_rgba(255,176,205,0.4)] font-semibold scale-[1.02]'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    className={`text-xs px-1.5 py-0.2 rounded-full ${
                      isActive
                        ? 'bg-on-secondary/20 text-on-secondary'
                        : 'bg-surface-container-high text-outline'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Works Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-lg">
          {filteredWorks.map((artwork) => (
            <WorkCard
              key={artwork.id}
              artwork={artwork}
              onInspect={onInspectArtwork}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
