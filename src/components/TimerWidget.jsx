import { useState, useEffect, useRef, useCallback } from "react";

const CIRCLE_RADIUS = 54;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

export default function TimerWidget() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const intervalRef = useRef(null);

  const totalConfigured = hours * 3600 + minutes * 60 + seconds;

  const stop = useCallback(() => {
    clearInterval(intervalRef.current);
    setRunning(false);
  }, []);

  const start = useCallback(() => {
    if (remaining <= 0 && totalConfigured <= 0) return;
    const startVal = remaining > 0 ? remaining : totalConfigured;
    setTotalSeconds(startVal);
    setRemaining(startVal);
    setFinished(false);
    setRunning(true);
  }, [remaining, totalConfigured]);

  const pause = useCallback(() => stop(), [stop]);

  const reset = useCallback(() => {
    stop();
    setRemaining(0);
    setTotalSeconds(0);
    setFinished(false);
  }, [stop]);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(intervalRef.current);
          setRunning(false);
          setFinished(true);
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const displayTotal = remaining > 0 ? remaining : totalConfigured;
  const displayHours = Math.floor(displayTotal / 3600);
  const displayMinutes = Math.floor((displayTotal % 3600) / 60);
  const displaySeconds = displayTotal % 60;

  const progress =
    totalSeconds > 0 ? (totalSeconds - remaining) / totalSeconds : 0;
  const strokeDashoffset = CIRCLE_CIRCUMFERENCE * (1 - progress);

  const fmt = (n) => String(n).padStart(2, "0");

  const adjHours = (d) => setHours((h) => Math.max(0, Math.min(23, h + d)));
  const adjMinutes = (d) => setMinutes((m) => Math.max(0, Math.min(59, m + d)));
  const adjSeconds = (d) => setSeconds((s) => Math.max(0, Math.min(59, s + d)));

  const SpinnerControl = ({ label, value, onUp, onDown }) => (
    <div className="flex flex-col items-center gap-1">
      <button
        onClick={onUp}
        disabled={running}
        className="text-gray-400 hover:text-white transition-colors text-lg leading-none disabled:opacity-30 disabled:cursor-not-allowed p-1"
      >
        ▲
      </button>
      <span className="timer-display text-white font-bold text-2xl w-10 text-center">
        {fmt(value)}
      </span>
      <button
        onClick={onDown}
        disabled={running}
        className="text-gray-400 hover:text-white transition-colors text-lg leading-none disabled:opacity-30 disabled:cursor-not-allowed p-1"
      >
        ▼
      </button>
      <span className="text-gray-600 text-xs uppercase tracking-wider">{label}</span>
    </div>
  );

  return (
    <div className="h-full bg-dark-700 rounded-2xl p-5 flex flex-col justify-between shadow-card">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-sm">⏱ Countdown Timer</h3>
        {finished && (
          <span className="text-accent-green text-xs font-bold animate-pulse bg-accent-green/10 px-2 py-0.5 rounded-full">
            Time's Up!
          </span>
        )}
      </div>

      <div className="flex items-center justify-center gap-8">
        {/* Circular progress ring */}
        <div className="relative w-36 h-36 flex-shrink-0">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
            {/* Track */}
            <circle
              cx="64"
              cy="64"
              r={CIRCLE_RADIUS}
              fill="none"
              stroke="#2a2a2a"
              strokeWidth="8"
            />
            {/* Progress */}
            <circle
              cx="64"
              cy="64"
              r={CIRCLE_RADIUS}
              fill="none"
              stroke={finished ? "#39ff14" : "#f43f5e"}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={CIRCLE_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          {/* Center display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className={`timer-display font-bold text-xl ${
                finished ? "text-accent-green" : running ? "text-white" : "text-gray-400"
              }`}
            >
              {`${fmt(displayHours)}:${fmt(displayMinutes)}:${fmt(displaySeconds)}`}
            </span>
          </div>
        </div>

        {/* Spinners */}
        <div className="flex items-center gap-3">
          <SpinnerControl
            label="Hours"
            value={hours}
            onUp={() => adjHours(1)}
            onDown={() => adjHours(-1)}
          />
          <span className="text-gray-600 font-bold text-2xl mb-5">:</span>
          <SpinnerControl
            label="Minutes"
            value={minutes}
            onUp={() => adjMinutes(1)}
            onDown={() => adjMinutes(-1)}
          />
          <span className="text-gray-600 font-bold text-2xl mb-5">:</span>
          <SpinnerControl
            label="Seconds"
            value={seconds}
            onUp={() => adjSeconds(1)}
            onDown={() => adjSeconds(-1)}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-2 mt-3">
        {!running ? (
          <button
            id="timer-start"
            onClick={start}
            disabled={totalConfigured === 0 && remaining === 0}
            className="flex-1 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 bg-gradient-to-r from-rose-500 to-pink-600 text-white hover:shadow-glow-pink hover:scale-[1.02] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            {remaining > 0 ? "Resume" : "Start"}
          </button>
        ) : (
          <button
            id="timer-pause"
            onClick={pause}
            className="flex-1 py-2.5 rounded-xl font-bold text-sm bg-amber-500 text-black hover:bg-amber-400 transition-all duration-300"
          >
            Pause
          </button>
        )}
        <button
          id="timer-reset"
          onClick={reset}
          className="px-4 py-2.5 rounded-xl font-bold text-sm bg-dark-600 text-gray-400 hover:text-white hover:bg-dark-500 border border-white/10 transition-all duration-300"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
