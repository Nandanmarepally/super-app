import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import { searchMoviesByGenre, fetchMovieDetails } from "../services/movieApi";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";

export default function Movies() {
  const navigate = useNavigate();
  const user = useStore((s) => s.user);
  const categories = useStore((s) => s.categories);

  const [moviesByGenre, setMoviesByGenre] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [movieDetails, setMovieDetails] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // Fetch movies for all selected categories
  useEffect(() => {
    if (categories.length === 0) return;
    setLoading(true);

    Promise.all(
      categories.map(async (genre) => {
        const movies = await searchMoviesByGenre(genre);
        return [genre, movies];
      })
    ).then((results) => {
      const byGenre = Object.fromEntries(results);
      setMoviesByGenre(byGenre);
      setLoading(false);
    });
  }, [categories]);

  const handleMovieClick = async (movie) => {
    setSelectedMovie(movie);
    setMovieDetails(null);
    setDetailLoading(true);
    try {
      const details = await fetchMovieDetails(movie.imdbID);
      setMovieDetails(details);
    } catch {
      setMovieDetails({ ...movie, Plot: "Details unavailable.", Actors: "N/A" });
    } finally {
      setDetailLoading(false);
    }
  };

  const closeModal = () => {
    setSelectedMovie(null);
    setMovieDetails(null);
  };

  const initials = user.name
    ? user.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)
    : "U";

  return (
    <div className="min-h-screen bg-dark-900">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-dark-900/90 backdrop-blur-sm border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-gray-500 hover:text-white transition-colors text-sm flex items-center gap-1.5"
          >
            ← Dashboard
          </button>
          <span className="text-gray-700">|</span>
          <p className="text-accent-green font-semibold text-sm">✦ Super App</p>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-white text-sm font-medium hidden sm:block">
            Entertainment according to your choice
          </p>
          <div className="w-10 h-10 rounded-full bg-profile-gradient flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
            {initials}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="px-6 py-8">
        <div className="mb-8">
          <h1 className="text-white text-2xl font-bold">
            Entertainment according to your choice
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Showing movies for: {categories.join(", ")}
          </p>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="w-10 h-10 border-3 border-accent-green/20 border-t-accent-green rounded-full animate-spin" />
            <p className="text-gray-500 text-sm">Loading movies…</p>
          </div>
        )}

        {!loading && (
          <div className="space-y-10">
            {categories.map((genre) => {
              const movies = moviesByGenre[genre] || [];
              return (
                <div key={genre} className="animate-fade-in">
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="text-white text-lg font-bold">{genre}</h2>
                    <span className="text-gray-600 text-sm">({movies.length} movies)</span>
                    <div className="flex-1 h-px bg-white/5" />
                  </div>

                  {movies.length === 0 ? (
                    <p className="text-gray-600 text-sm pl-1">No movies found for this genre.</p>
                  ) : (
                    <div className="flex gap-4 overflow-x-auto pb-3 scrollbar-hide">
                      {movies.map((movie) => (
                        <MovieCard
                          key={movie.imdbID || movie.Title}
                          movie={movie}
                          onClick={handleMovieClick}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Movie Detail Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          details={
            detailLoading
              ? { Title: selectedMovie.Title, Year: selectedMovie.Year, Plot: "Loading details…" }
              : movieDetails
          }
          onClose={closeModal}
        />
      )}
    </div>
  );
}
