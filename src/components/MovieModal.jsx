import { useEffect, useRef } from "react";

export default function MovieModal({ movie, details, onClose }) {
  const backdropRef = useRef(null);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    // Prevent body scroll
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === backdropRef.current) onClose();
  };

  const hasPoster =
    details?.Poster && details.Poster !== "N/A" && !details.Poster.includes("placeholder");

  const ratingNum = parseFloat(details?.imdbRating);
  const ratingColor =
    ratingNum >= 8
      ? "text-green-400"
      : ratingNum >= 6
      ? "text-amber-400"
      : "text-red-400";

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
    >
      <div className="relative bg-dark-700 rounded-2xl overflow-hidden w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up border border-white/10">
        {/* Close button */}
        <button
          id="modal-close"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 bg-dark-900/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-dark-600 transition-all duration-200 text-xl"
        >
          ×
        </button>

        <div className="flex flex-col md:flex-row">
          {/* Poster */}
          <div className="md:w-56 flex-shrink-0">
            {hasPoster ? (
              <img
                src={details.Poster}
                alt={details.Title}
                className="w-full h-72 md:h-full object-cover"
              />
            ) : (
              <div className="w-full h-72 md:h-full bg-dark-600 flex items-center justify-center">
                <span className="text-6xl">🎬</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex-1 p-6">
            <div className="mb-4">
              <h2 className="text-white text-xl font-bold leading-tight mb-1">
                {details?.Title || movie.Title}
              </h2>
              <div className="flex items-center gap-2 flex-wrap">
                {details?.Year && (
                  <span className="text-gray-400 text-sm">{details.Year}</span>
                )}
                {details?.Runtime && (
                  <>
                    <span className="text-gray-700">•</span>
                    <span className="text-gray-400 text-sm">{details.Runtime}</span>
                  </>
                )}
                {details?.imdbRating && details.imdbRating !== "N/A" && (
                  <>
                    <span className="text-gray-700">•</span>
                    <span className={`font-bold text-sm ${ratingColor}`}>
                      ⭐ {details.imdbRating}/10
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Genre chips */}
            {details?.Genre && details.Genre !== "N/A" && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {details.Genre.split(", ").map((g) => (
                  <span
                    key={g}
                    className="text-xs bg-white/10 text-white/80 px-2.5 py-1 rounded-full border border-white/10"
                  >
                    {g}
                  </span>
                ))}
              </div>
            )}

            {/* Plot */}
            {details?.Plot && details.Plot !== "N/A" && (
              <div className="mb-4">
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Plot</p>
                <p className="text-gray-300 text-sm leading-relaxed">{details.Plot}</p>
              </div>
            )}

            {/* Cast */}
            {details?.Actors && details.Actors !== "N/A" && (
              <div className="mb-3">
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Cast</p>
                <p className="text-gray-300 text-sm">{details.Actors}</p>
              </div>
            )}

            {/* Director */}
            {details?.Director && details.Director !== "N/A" && (
              <div>
                <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">Director</p>
                <p className="text-gray-300 text-sm">{details.Director}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
