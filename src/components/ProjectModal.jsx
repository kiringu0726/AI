import React, { useEffect } from 'react';

export default function ProjectModal({ artwork, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!artwork) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-space-sm md:p-space-lg bg-surface-container-lowest/90 backdrop-blur-xl transition-all duration-300 animate-in fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-surface-container rounded-2xl border border-primary/30 shadow-[0_0_60px_rgba(160,120,255,0.35)] overflow-hidden"
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-space-lg py-space-md bg-surface-container-high border-b border-surface-container-highest/60">
          <div className="flex items-center gap-space-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse shadow-[0_0_8px_#ffb0cd]"></span>
            <span className="font-title-md text-base sm:text-lg font-semibold text-on-surface">
              {artwork.title}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-label-sm font-label-sm bg-primary-container text-on-primary-container font-semibold">
              {artwork.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-bright transition-colors"
            title="關閉 (Esc)"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-space-lg md:p-space-xl space-y-space-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
            {/* Artwork Display */}
            <div className="lg:col-span-7 rounded-xl overflow-hidden bg-surface-container-lowest border border-surface-container-high/60 shadow-inner flex items-center justify-center group relative">
              <img
                src={artwork.coverImg}
                alt={artwork.title}
                className="w-full h-auto max-h-[62vh] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute bottom-3 right-3 px-space-sm py-1 rounded bg-surface-container-lowest/85 backdrop-blur-md text-label-sm font-label-sm text-secondary flex items-center gap-1 border border-secondary/30">
                <span className="material-symbols-outlined text-[14px]">zoom_in</span>
                <span>INSPECTOR READY</span>
              </div>
            </div>

            {/* Metadata & Details */}
            <div className="lg:col-span-5 flex flex-col gap-space-md">
              <div>
                <span className="text-label-sm font-label-sm text-secondary uppercase tracking-widest font-mono">
                  PROJECT ARCHIVE // {artwork.date}
                </span>
                <h3 className="font-headline-sm text-xl text-on-surface mt-1 font-bold">
                  {artwork.titleZh} ({artwork.title})
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-2.5 leading-relaxed">
                  {artwork.fullDesc || artwork.shortDesc}
                </p>
              </div>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-space-sm p-space-md rounded-xl bg-surface-container-high/60 border border-surface-container-highest/40">
                <div>
                  <span className="block text-label-sm font-label-sm text-outline">Production Tool</span>
                  <span className="font-title-md text-title-md text-primary mt-0.5 block font-semibold">
                    {artwork.tools?.join(', ')}
                  </span>
                </div>
                <div>
                  <span className="block text-label-sm font-label-sm text-outline">Target Medium</span>
                  <span className="font-title-md text-title-md text-secondary mt-0.5 block font-semibold">
                    {artwork.targetMedium || 'Digital Media'}
                  </span>
                </div>
                <div>
                  <span className="block text-label-sm font-label-sm text-outline">Resolution</span>
                  <span className="font-title-md text-title-md text-on-surface mt-0.5 block font-mono">
                    {artwork.resolution || '6000 x 4000 px'}
                  </span>
                </div>
                <div>
                  <span className="block text-label-sm font-label-sm text-outline">Color Space</span>
                  <span className="font-title-md text-title-md text-on-surface mt-0.5 block font-mono">
                    {artwork.colorSpace || 'sRGB Wide'}
                  </span>
                </div>
              </div>

              {/* Workflow Breakdown Sequence */}
              <div>
                <h4 className="font-title-md text-title-md text-on-surface mb-space-sm flex items-center gap-1.5 font-semibold">
                  <span className="material-symbols-outlined text-primary text-[18px]">account_tree</span>
                  <span>Creation Phase Sequence</span>
                </h4>
                <div className="grid grid-cols-2 gap-2 text-label-sm font-label-sm">
                  {artwork.phases?.map((phase, idx) => (
                    <div
                      key={idx}
                      className="p-space-sm rounded-lg bg-surface-container-high border border-surface-container-highest/40 flex flex-col"
                    >
                      <span className="text-secondary font-bold">
                        {phase.step} {phase.name}
                      </span>
                      <span className="text-on-surface-variant text-xs mt-0.5">
                        {phase.desc}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
