import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import CategoryCard from "../components/CategoryCard";

const GENRES = [
  "Action", "Drama", "Romance",
  "Thriller", "Western", "Horror",
  "Fantasy", "Music", "Fiction",
];

const MIN_SELECTION = 3;

export default function Categories() {
  const storeCategories = useStore((s) => s.categories);
  const setCategories = useStore((s) => s.setCategories);
  const user = useStore((s) => s.user);
  const navigate = useNavigate();

  const [selected, setSelected] = useState(storeCategories);

  const toggleGenre = (genre) => {
    setSelected((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const handleContinue = () => {
    if (selected.length >= MIN_SELECTION) {
      setCategories(selected);
      navigate("/dashboard");
    }
  };

  const isValid = selected.length >= MIN_SELECTION;

  return (
    <div className="min-h-screen bg-dark-900 flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-2/5 flex-col justify-between p-12 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/3 right-0 w-64 h-64 bg-accent-green/5 rounded-full blur-3xl pointer-events-none" />

        {/* Top */}
        <div>
          <button
            onClick={() => navigate("/")}
            className="text-gray-500 hover:text-white transition-colors text-sm flex items-center gap-2 mb-12"
          >
            ← Back
          </button>

          <p className="text-accent-green text-sm font-semibold tracking-widest uppercase mb-4">
            ✦ Super App
          </p>
          <h1 className="text-4xl font-extrabold text-white leading-tight mb-4">
            Choose your
            <br />
            entertainment
            <br />
            category
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed mb-8">
            Select at least {MIN_SELECTION} categories to personalize your dashboard and movie recommendations.
          </p>

          {/* Selected chips */}
          {selected.length > 0 && (
            <div className="space-y-2">
              <p className="text-gray-600 text-xs uppercase tracking-wider mb-2">Selected</p>
              <div className="flex flex-wrap gap-2">
                {selected.map((genre) => (
                  <button
                    key={genre}
                    onClick={() => toggleGenre(genre)}
                    className="category-chip hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400 transition-all duration-200 group"
                    title="Click to remove"
                  >
                    {genre}
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">×</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Validation message */}
          {!isValid && selected.length > 0 && (
            <div className="mt-4 flex items-center gap-2 text-amber-400 text-sm">
              <span>⚠</span>
              <span>
                {MIN_SELECTION - selected.length} more selection{MIN_SELECTION - selected.length !== 1 ? "s" : ""} required
              </span>
            </div>
          )}
          {!isValid && selected.length === 0 && (
            <div className="mt-4 flex items-center gap-2 text-gray-600 text-sm">
              <span>ℹ</span>
              <span>Minimum {MIN_SELECTION} categories required</span>
            </div>
          )}
        </div>

        {/* Bottom — Continue button */}
        <div>
          <div className="mb-4 text-sm text-gray-500">
            {selected.length}/{GENRES.length} selected
          </div>
          <button
            id="cat-continue"
            onClick={handleContinue}
            disabled={!isValid}
            className={`
              w-full py-3.5 rounded-xl font-bold text-base transition-all duration-300
              ${isValid
                ? "btn-primary"
                : "bg-dark-600 text-gray-600 cursor-not-allowed border border-white/5"
              }
            `}
          >
            {isValid ? "Next Page →" : `Select ${MIN_SELECTION - selected.length} More`}
          </button>

          <p className="mt-3 text-xs text-gray-700 text-center">
            Signed in as {user.username || user.name}
          </p>
        </div>
      </div>

      {/* Right Panel — Cards Grid */}
      <div className="flex-1 p-6 lg:p-10 overflow-y-auto">
        {/* Mobile header */}
        <div className="lg:hidden mb-6">
          <p className="text-accent-green text-sm font-semibold uppercase tracking-widest">✦ Super App</p>
          <h1 className="text-2xl font-bold text-white mt-1">Choose your categories</h1>
          <p className="text-gray-500 text-sm mt-1">Select at least {MIN_SELECTION}</p>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-2xl ml-auto">
          {GENRES.map((genre) => (
            <CategoryCard
              key={genre}
              genre={genre}
              isSelected={selected.includes(genre)}
              onToggle={toggleGenre}
            />
          ))}
        </div>

        {/* Mobile footer */}
        <div className="lg:hidden mt-6 space-y-3">
          {selected.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selected.map((g) => (
                <span key={g} className="category-chip">{g}</span>
              ))}
            </div>
          )}
          {!isValid && (
            <p className="text-amber-400 text-sm flex items-center gap-1">
              <span>⚠</span> Minimum {MIN_SELECTION} categories required
            </p>
          )}
          <button
            onClick={handleContinue}
            disabled={!isValid}
            className={`w-full py-3 rounded-xl font-bold text-base transition-all duration-300 ${isValid ? "btn-primary" : "bg-dark-600 text-gray-600 cursor-not-allowed"}`}
          >
            {isValid ? "Next Page →" : `Select ${MIN_SELECTION - selected.length} more`}
          </button>
        </div>
      </div>
    </div>
  );
}
