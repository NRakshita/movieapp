/**
 * Home page: hero banner + multiple horizontal movie rows
 * All data from OMDb API with loading and error states
 */

import { useState, useEffect } from 'react';
import { fetchMoviesByKeyword } from '../services/api';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import MovieRow from '../components/MovieRow';

const CATEGORIES = [
  { title: 'Trending Now', keyword: 'avengers' },
  { title: 'Popular Movies', keyword: 'batman' },
  { title: 'Action', keyword: 'mission' },
  { title: 'Sci-Fi', keyword: 'star' },
  { title: 'Drama', keyword: 'love' },
];

export default function Home() {
  const [bannerMovie, setBannerMovie] = useState(null);
  const [rows, setRows] = useState(CATEGORIES.map(() => []));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      setError(null);
      setLoading(true);
      try {
        const results = await Promise.all(
          CATEGORIES.map(({ keyword }) => fetchMoviesByKeyword(keyword))
        );
        setRows(results.map((r) => r || []));
        const firstWithPoster = results[0]?.find((m) => m.Poster && m.Poster !== 'N/A') ?? results[0]?.[0];
        setBannerMovie(firstWithPoster || null);
      } catch (err) {
        const message = err.response?.data?.Error
          || (err.code === 'ECONNABORTED' ? 'Request timed out. Check your connection.' : null)
          || err.message
          || 'Failed to load movies. Please try again.';
        setError(message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Global error UI when API fails
  if (error) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white">
        <Navbar />
        <main className="pt-24 px-4 md:px-8 flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="max-w-md rounded-xl bg-red-950/40 border border-red-800/60 p-8">
            <h2 className="text-xl font-semibold text-red-200 mb-2">Something went wrong</h2>
            <p className="text-red-100/90 text-sm mb-4">{error}</p>
            <p className="text-neutral-400 text-xs">
              Check your connection and try again.
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      <main className="pt-0">
        {/* Hero banner - show skeleton until we have a movie */}
        {loading ? (
          <div className="relative h-[55vh] min-h-[320px] bg-neutral-900 flex items-end">
            <div className="w-full max-w-2xl px-4 md:px-8 pb-12">
              <p className="text-white/70 text-sm font-medium mb-4">Loading movies…</p>
              <div className="space-y-3 animate-pulse">
                <div className="h-10 bg-neutral-700 rounded w-3/4" />
                <div className="h-4 bg-neutral-700 rounded w-full max-w-md" />
                <div className="h-4 bg-neutral-700 rounded w-5/6 max-w-sm" />
                <div className="flex gap-3 pt-2">
                  <div className="h-10 w-24 bg-neutral-700 rounded" />
                  <div className="h-10 w-28 bg-neutral-700 rounded" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Banner movie={bannerMovie} />
        )}

        {/* Movie rows */}
        <div className="relative -mt-16 z-20">
          {CATEGORIES.map((cat, i) => (
            <MovieRow
              key={cat.keyword}
              title={cat.title}
              movies={rows[i]}
              loading={loading}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
