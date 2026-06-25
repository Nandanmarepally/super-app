import { useStore } from "../store/useStore";

const AVATAR_COLORS = [
  "from-violet-600 to-purple-800",
  "from-cyan-500 to-blue-700",
  "from-emerald-500 to-teal-700",
  "from-rose-500 to-pink-700",
];

export default function UserProfileWidget() {
  const user = useStore((s) => s.user);
  const categories = useStore((s) => s.categories);

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "??";

  const colorIndex = user.name
    ? user.name.charCodeAt(0) % AVATAR_COLORS.length
    : 0;

  return (
    <div className="h-full bg-profile-gradient rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden shadow-card">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-16 translate-x-16" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-12 -translate-x-12" />

      <div className="relative z-10">
        {/* Avatar + Info */}
        <div className="flex items-center gap-4 mb-5">
          <div
            className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${AVATAR_COLORS[colorIndex]} flex items-center justify-center text-white text-xl font-bold shadow-lg flex-shrink-0`}
          >
            {initials}
          </div>
          <div className="min-w-0">
            <h3 className="text-white font-bold text-lg truncate">{user.name}</h3>
            <p className="text-white/60 text-sm truncate">{user.email}</p>
            <p className="text-white/80 font-semibold text-base">
              @{user.username}
            </p>
          </div>
        </div>

        {/* Info rows */}
        <div className="space-y-2 mb-5">
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <span>📱</span>
            <span>{user.mobile}</span>
          </div>
        </div>

        {/* Category chips */}
        <div>
          <p className="text-white/40 text-xs uppercase tracking-wider mb-2">Interests</p>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <span
                key={cat}
                className="text-xs text-white/90 bg-white/15 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/20 font-medium"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
