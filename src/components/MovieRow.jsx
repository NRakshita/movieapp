/**
 * Horizontal scrollable row of movie cards
 * Smooth scroll, no visible scrollbar, skeleton while loading
 */

import { useRef } from 'react';
import MovieCard from './MovieCard';

// Skeleton card placeholder while loading
function SkeletonCard() {
  return (
    <div className="flex-shrink-0 w-[140px] sm:w-[160px] md:w-[180px]">
      <div className="aspect-[2/3] rounded-lg bg-neutral-800 animate-pulse" />
    </div>
  );
}

export default function MovieRow({ title, movies, loading, error }) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  if (error) {
    return (
      <section className="mb-8">
        <h2 className="text-lg md:text-xl font-semibold text-white mb-4 px-4 md:px-8">
          {title}
        </h2>
        <div className="px-4 md:px-8 py-8 rounded-lg bg-red-950/30 border border-red-900/50 text-red-200 text-center">
          Failed to load. Please check your API key and try again.
        </div>
      </section>
    );
  }

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between px-4 md:px-8 mb-4">
        <h2 className="text-lg md:text-xl font-semibold text-white">
          {title}
        </h2>
        {!loading && movies?.length > 0 && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Scroll left"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Scroll right"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto overflow-y-hidden scroll-smooth px-4 md:px-8 pb-2 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* Hide scrollbar for WebKit */}
        <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>

        {loading ? (
          <>
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </>
        ) : (
          movies?.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))
        )}
      </div>
    </section>
  );
}
