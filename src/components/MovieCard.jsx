export default function MovieCard({ movie, onClick }) {
  const hasPoster =
    movie.Poster && movie.Poster !== "N/A" && !movie.Poster.includes("placeholder");

  return (
    <button
      onClick={() => onClick(movie)}
      className="
        relative flex-shrink-0 w-36 h-52 rounded-xl overflow-hidden
        group cursor-pointer transition-all duration-300
        hover:scale-105 hover:shadow-card-hover hover:z-10
        ring-1 ring-white/5 hover:ring-accent-green/30
      "
    >
      {/* Poster */}
      {hasPoster ? (
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />
      ) : null}

      {/* Fallback placeholder */}
      <div
        className="absolute inset-0 bg-dark-600 flex-col items-center justify-center text-center p-3"
        style={{ display: hasPoster ? "none" : "flex" }}
      >
        <span className="text-4xl mb-2">🎬</span>
        <span className="text-gray-400 text-xs font-medium leading-tight">
          {movie.Title}
        </span>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

      {/* Title on hover */}
      <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-xs font-semibold leading-tight line-clamp-2">
          {movie.Title}
        </p>
        <p className="text-gray-400 text-xs mt-0.5">{movie.Year}</p>
      </div>

      {/* Play icon */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
        <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
    </button>
  );
}
