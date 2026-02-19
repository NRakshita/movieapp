/**
 * Hero banner with first movie as backdrop
 * Displays title, year, type, Play & More Info buttons
 */

export default function Banner({ movie }) {
  if (!movie) return null;

  const backdropUrl = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;

  return (
    <header className="relative h-[55vh] min-h-[320px] md:min-h-[400px] flex items-end">
      {/* Backdrop image */}
      <div className="absolute inset-0">
        {backdropUrl ? (
          <img
            src={backdropUrl}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-neutral-900" />
        )}
        {/* Gradient overlays for readability */}
        <div className="absolute inset-0 bg-gradient-bottom" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-2xl px-4 md:px-8 pb-12 md:pb-16 animate-fade-in">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-lg mb-3">
          {movie.Title}
        </h1>
        <p className="text-white/90 text-sm md:text-base line-clamp-3 mb-6 drop-shadow-md max-w-xl">
          {movie.Year} · {movie.Type || 'movie'}
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="px-5 py-2.5 rounded-md font-semibold bg-white text-black hover:bg-white/90 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Play
          </button>
          <button
            type="button"
            className="px-5 py-2.5 rounded-md font-semibold bg-white/20 text-white border border-white/40 hover:bg-white/30 transition-colors flex items-center gap-2"
          >
            More Info
          </button>
        </div>
      </div>
    </header>
  );
}
