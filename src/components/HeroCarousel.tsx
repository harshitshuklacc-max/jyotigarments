/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const HeroCarousel: React.FC = () => {
  const { banners, navigateTo } = useApp();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto rotate banners every 6 seconds
  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners]);

  if (!banners.length) {
    return (
      <div className="h-64 sm:h-96 w-full bg-zinc-900 border border-zinc-800 animate-pulse flex items-center justify-center">
        <span className="text-zinc-500 text-xs font-mono">Loading promotions...</span>
      </div>
    );
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const currentBanner = banners[currentIndex];

  return (
    <div id="hero-carousel" className="relative w-full h-[320px] sm:h-[420px] md:h-[480px] bg-neutral-950 overflow-hidden group">
      
      {/* Active Carousel Slide */}
      <div className="w-full h-full relative">
        <img
          src={currentBanner.imageUrl}
          alt={currentBanner.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center translate-all duration-1000 scale-[1.01] group-hover:scale-[1.02] filter brightness-75 contrast-105"
        />
        
        {/* Dark subtle overlay vignette */}
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-transparent"></div>

        {/* Caption Placements */}
        <div className="absolute inset-x-0 bottom-0 py-12 p-4 sm:p-8 md:p-12 lg:p-16 text-white max-w-5xl mx-auto flex flex-col items-start gap-3 sm:gap-4.5 z-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
          
          <div className="flex items-center gap-1 bg-amber-950/45 text-amber-205 text-amber-305 text-amber-300 border border-amber-500/30 text-[10px] sm:text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full font-mono">
            <Sparkles size={11} className="text-amber-500 animate-pulse" />
            <span>BILASPUR EXCLUSIVE FABRICS</span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight uppercase text-amber-100 max-w-3xl drop-shadow-md">
            {currentBanner.title}
          </h2>

          <p className="text-xs sm:text-sm text-zinc-300 font-light max-w-xl leading-relaxed drop-shadow-xs">
            {currentBanner.subtitle}
          </p>

          <button
            onClick={() => {
              if (currentBanner.linkTo.startsWith('/category/')) {
                const slug = currentBanner.linkTo.replace('/category/', '');
                navigateTo('shop', slug);
              } else {
                navigateTo('shop', null);
              }
            }}
            className="mt-2 bg-amber-200 hover:bg-amber-305 hover:bg-amber-300 text-zinc-950 font-sans text-xs font-bold py-2.5 sm:py-3 px-6 rounded shadow-xl hover:scale-105 transition active:scale-95 flex items-center gap-1"
          >
            Explore Collection Now
          </button>
        </div>
      </div>

      {/* Manual Controls (Paddles) */}
      {banners.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-zinc-900/55 hover:bg-amber-200 text-zinc-300 hover:text-zinc-950 border border-zinc-800 h-9 w-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:scale-105 transition-all duration-300 z-20"
            title="Previous Promotion"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-zinc-900/55 hover:bg-amber-200 text-zinc-300 hover:text-zinc-950 border border-zinc-800 h-9 w-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:scale-105 transition-all duration-300 z-20"
            title="Next Promotion"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      {/* Slide Indicators dot bar */}
      {banners.length > 1 && (
        <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2 z-20">
          {banners.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'bg-amber-500 w-6' : 'bg-white/40 w-1.5 hover:bg-white/75'
              }`}
            ></button>
          ))}
        </div>
      )}

    </div>
  );
};
