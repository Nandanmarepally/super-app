import { useState, useEffect, useRef } from "react";
import { fetchHeadlines } from "../services/newsApi";

export default function NewsWidget() {
  const [articles, setArticles] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    fetchHeadlines().then((data) => {
      setArticles(data);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (articles.length === 0 || paused) return;
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % articles.length);
    }, 3000);
    return () => clearInterval(intervalRef.current);
  }, [articles, paused]);

  const article = articles[index];

  const goTo = (i) => setIndex(i);

  return (
    <div className="h-full flex flex-col bg-dark-700 rounded-2xl overflow-hidden shadow-card">
      {loading && (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-accent-green/30 border-t-accent-green rounded-full animate-spin" />
        </div>
      )}

      {!loading && article && (
        <>
          {/* Article Image */}
          <div className="relative h-44 flex-shrink-0 overflow-hidden">
            <img
              src={article.urlToImage || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80"}
              alt={article.title}
              className="w-full h-full object-cover transition-all duration-700"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-700 via-transparent to-transparent" />

            {/* Source badge */}
            <div className="absolute top-3 left-3">
              <span className="bg-dark-900/80 backdrop-blur-sm text-white text-xs px-2.5 py-1 rounded-full border border-white/10">
                {article.source?.name || "News"}
              </span>
            </div>

            {/* Pause/Play button */}
            <button
              onClick={() => setPaused((p) => !p)}
              className="absolute top-3 right-3 w-7 h-7 bg-dark-900/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white/70 hover:text-white transition-colors"
            >
              {paused ? "▶" : "⏸"}
            </button>
          </div>

          {/* Article Content */}
          <div className="flex-1 p-4 flex flex-col justify-between overflow-hidden">
            <div>
              <h3 className="text-white font-bold text-sm leading-snug line-clamp-2 mb-2">
                {article.title}
              </h3>
              <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">
                {article.description || "No description available."}
              </p>
            </div>

            {/* Navigation dots */}
            <div className="flex items-center justify-between mt-3">
              <div className="flex gap-1">
                {articles.slice(0, 6).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === index % 6
                        ? "w-4 h-1.5 bg-accent-green"
                        : "w-1.5 h-1.5 bg-gray-600 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-600 text-xs">
                {(index % articles.length) + 1}/{articles.length}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
