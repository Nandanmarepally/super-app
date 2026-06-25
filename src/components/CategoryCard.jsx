// Category metadata: label, colors, background image
const GENRE_CONFIG = {
  Action: {
    color: "from-orange-500 to-red-600",
    border: "border-orange-500",
    bg: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400&q=80",
    shadow: "shadow-orange-500/30",
  },
  Drama: {
    color: "from-purple-500 to-violet-700",
    border: "border-purple-500",
    bg: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80",
    shadow: "shadow-purple-500/30",
  },
  Romance: {
    color: "from-green-500 to-emerald-700",
    border: "border-green-500",
    bg: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=400&q=80",
    shadow: "shadow-green-500/30",
  },
  Thriller: {
    color: "from-cyan-500 to-blue-700",
    border: "border-cyan-500",
    bg: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=400&q=80",
    shadow: "shadow-cyan-500/30",
  },
  Western: {
    color: "from-amber-500 to-yellow-700",
    border: "border-amber-500",
    bg: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
    shadow: "shadow-amber-500/30",
  },
  Horror: {
    color: "from-slate-400 to-gray-700",
    border: "border-slate-400",
    bg: "https://images.unsplash.com/photo-1501862700950-18382cd41497?w=400&q=80",
    shadow: "shadow-slate-400/30",
  },
  Fantasy: {
    color: "from-pink-500 to-rose-700",
    border: "border-pink-500",
    bg: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&q=80",
    shadow: "shadow-pink-500/30",
  },
  Music: {
    color: "from-red-500 to-rose-700",
    border: "border-red-500",
    bg: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80",
    shadow: "shadow-red-500/30",
  },
  Fiction: {
    color: "from-indigo-500 to-blue-800",
    border: "border-indigo-500",
    bg: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&q=80",
    shadow: "shadow-indigo-500/30",
  },
};

export default function CategoryCard({ genre, isSelected, onToggle }) {
  const config = GENRE_CONFIG[genre] || GENRE_CONFIG.Action;

  return (
    <button
      id={`cat-${genre.toLowerCase()}`}
      onClick={() => onToggle(genre)}
      className={`
        relative overflow-hidden rounded-2xl aspect-[3/4] w-full
        cursor-pointer transition-all duration-300 group
        ${isSelected
          ? `ring-2 ring-offset-2 ring-offset-dark-900 ${config.border} shadow-lg ${config.shadow}`
          : "ring-1 ring-white/5 hover:ring-white/20"
        }
      `}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
        style={{ backgroundImage: `url('${config.bg}')` }}
      />

      {/* Gradient Overlay */}
      <div
        className={`
          absolute inset-0 bg-gradient-to-b
          ${isSelected
            ? `from-transparent via-black/20 to-black/80`
            : "from-transparent via-black/30 to-black/85"
          }
          transition-all duration-300
        `}
      />

      {/* Color accent at top */}
      <div
        className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${config.color} opacity-${isSelected ? "100" : "60"} transition-opacity duration-300`}
      />

      {/* Selected Checkmark Badge */}
      {isSelected && (
        <div className="absolute top-3 right-3 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-lg animate-fade-in">
          <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
      )}

      {/* Genre Label */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <span
          className={`
            text-white font-bold text-base drop-shadow-lg
            bg-gradient-to-r ${config.color} bg-clip-text
            ${isSelected ? "text-transparent" : ""}
            transition-all duration-300
          `}
        >
          {genre}
        </span>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/5" />
    </button>
  );
}

export { GENRE_CONFIG };
