/**
 * Single movie card with poster image
 * Hover: scale + shadow for Netflix-style interaction
 */

export default function MovieCard({ movie }) {
  const posterUrl = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : null;

  return (
    <div className="flex-shrink-0 w-[140px] sm:w-[160px] md:w-[180px] group">
      <div className="relative rounded-lg overflow-hidden bg-neutral-800 shadow-xl transition-all duration-300 ease-out hover:scale-105 hover:shadow-2xl hover:shadow-black/50 hover:z-10">
        <div className="aspect-[2/3]">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={movie.Title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-500 text-sm">
              No image
            </div>
          )}
        </div>
        {/* Subtle gradient overlay on hover for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <p className="absolute bottom-0 left-0 right-0 p-2 text-white text-sm font-medium truncate opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg">
          {movie.Title}
        </p>
      </div>
    </div>
  );
}
