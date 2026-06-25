import { useNavigate } from "react-router-dom";
import UserProfileWidget from "../components/UserProfileWidget";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import TimerWidget from "../components/TimerWidget";
import NotesWidget from "../components/NotesWidget";
import { useStore } from "../store/useStore";

export default function Dashboard() {
  const navigate = useNavigate();
  const user = useStore((s) => s.user);

  return (
    <div className="min-h-screen bg-dark-900 p-4 md:p-6 lg:p-8">
      {/* Header */}
      <header className="flex items-center justify-between mb-6 lg:mb-8">
        <div>
          <p className="text-accent-green text-xs font-semibold uppercase tracking-widest">
            ✦ Super App
          </p>
          <h1 className="text-white text-xl font-bold mt-0.5">
            Welcome back, {user.name?.split(" ")[0]} 👋
          </h1>
        </div>
        <div className="flex gap-2">
          <button
            id="nav-movies"
            onClick={() => navigate("/movies")}
            className="btn-secondary text-sm py-2 px-4"
          >
            🎬 Movies
          </button>
          <button
            id="nav-logout"
            onClick={() => {
              useStore.getState().resetStore();
              navigate("/");
            }}
            className="bg-dark-600 text-gray-400 hover:text-white text-sm py-2 px-4 rounded-xl border border-white/10 transition-all duration-300"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5 auto-rows-auto">

        {/* Row 1: Profile (left) + Weather (middle+right spans 2 cols) */}
        <div className="lg:col-span-1 h-64 lg:h-72 animate-slide-up" style={{ animationDelay: "0ms" }}>
          <UserProfileWidget />
        </div>

        <div className="lg:col-span-2 h-64 lg:h-72 animate-slide-up" style={{ animationDelay: "80ms" }}>
          <WeatherWidget />
        </div>

        {/* Row 2: Timer (spans 2 cols) + News (right) */}
        <div className="lg:col-span-2 h-72 animate-slide-up" style={{ animationDelay: "160ms" }}>
          <TimerWidget />
        </div>

        <div className="lg:col-span-1 h-72 animate-slide-up" style={{ animationDelay: "240ms" }}>
          <NewsWidget />
        </div>

        {/* Row 3: Notes (full width) */}
        <div className="lg:col-span-3 h-52 animate-slide-up" style={{ animationDelay: "320ms" }}>
          <NotesWidget />
        </div>
      </div>
    </div>
  );
}
