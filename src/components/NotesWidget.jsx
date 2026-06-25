import { useStore } from "../store/useStore";

export default function NotesWidget() {
  const notes = useStore((s) => s.notes);
  const setNotes = useStore((s) => s.setNotes);

  return (
    <div className="h-full bg-amber-400 rounded-2xl p-5 flex flex-col shadow-card relative overflow-hidden">
      {/* Decorative lines (notebook effect) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(transparent, transparent 27px, #92400e 27px, #92400e 28px)",
          backgroundPositionY: "52px",
        }}
      />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-amber-900 font-bold text-base flex items-center gap-2">
            <span>📝</span> All notes
          </h3>
          {notes && (
            <button
              id="notes-clear"
              onClick={() => setNotes("")}
              className="text-amber-700 hover:text-amber-900 text-xs font-semibold transition-colors bg-amber-300/50 hover:bg-amber-300 px-2 py-1 rounded-lg"
            >
              Clear
            </button>
          )}
        </div>

        <textarea
          id="notes-input"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Type your notes here... they're saved automatically."
          className="
            flex-1 bg-transparent resize-none text-amber-900 text-sm
            placeholder-amber-700/50 leading-relaxed
            focus:outline-none font-medium
          "
          style={{ minHeight: "80px" }}
        />

        <div className="flex items-center justify-between mt-2 pt-2 border-t border-amber-500/30">
          <span className="text-amber-700 text-xs">
            {notes.length} characters
          </span>
          <span className="text-amber-700 text-xs flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-amber-600 rounded-full animate-pulse" />
            Auto-saved
          </span>
        </div>
      </div>
    </div>
  );
}
