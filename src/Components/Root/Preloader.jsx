import React, { useEffect, useState } from "react";

const Preloader = ({ onFinish }) => {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const fadeDelay = prefersReduced ? 100 : 600;
    const doneDelay = prefersReduced ? 220 : 1000;

    const fadeTimer = window.setTimeout(() => setClosing(true), fadeDelay);
    const doneTimer = window.setTimeout(() => onFinish(), doneDelay);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-neutral-950 px-6 text-center text-white transition-all duration-[400ms] ease-out ${
        closing
          ? "pointer-events-none scale-[1.03] opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      {/* Ambient Amber-Copper Studio Glow */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-amber-500/20 blur-[110px] sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -bottom-24 h-64 w-64 rounded-full bg-orange-600/15 blur-[100px]" />

      {/* Subtle Monitor Frame Crop Marks */}
      <div className="pointer-events-none absolute inset-5 rounded-3xl border border-white/[0.06] sm:inset-8">
        <span className="absolute left-4 top-4 font-mono text-[10px] font-bold tracking-[0.25em] text-amber-400/70">
          ● REC
        </span>
        <span className="absolute right-4 top-4 font-mono text-[10px] font-medium tracking-widest text-white/40">
          24 FPS
        </span>
        <span className="absolute bottom-4 left-4 font-mono text-[10px] tracking-widest text-white/35">
          TIMELINE // 01
        </span>
        <span className="absolute bottom-4 right-4 font-mono text-[10px] tracking-widest text-amber-300/50">
          MASTER
        </span>
      </div>

      {/* Center Reel Mark & Welcome Copy */}
      <div className="relative z-10 flex max-w-md flex-col items-center">
        <div className="preloader-mark relative flex h-20 w-20 items-center justify-center rounded-3xl border border-amber-400/35 bg-gradient-to-br from-amber-500/20 via-orange-500/10 to-neutral-900 shadow-[0_0_50px_rgba(245,158,11,0.22)]">
          <svg
            viewBox="0 0 64 64"
            className="h-14 w-14 overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <g className="preloader-orbit origin-center">
              <circle
                cx="32"
                cy="32"
                r="24"
                stroke="#F59E0B"
                strokeOpacity="0.22"
                strokeWidth="1.5"
              />
              <path
                d="M32 8A24 24 0 0 1 56 32"
                stroke="#FBBF24"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M32 56A24 24 0 0 1 8 32"
                stroke="#F97316"
                strokeOpacity="0.75"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
            <path
              d="M27.5 22.5L42 32L27.5 41.5V22.5Z"
              className="fill-amber-400"
            />
          </svg>
        </div>

        <p className="preloader-text mt-6 text-xs font-extrabold uppercase tracking-[0.34em] text-amber-300/95 sm:text-sm">
          Welcome to my portfolio
        </p>

        <p className="preloader-sub mt-1.5 text-[11px] font-medium tracking-wider text-white/50">
          Cuts, motion &amp; visual storytelling
        </p>

        {/* Progress Hairline */}
        <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-white/15 sm:w-52">
          <div className="preloader-progress h-full rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-orange-600" />
        </div>

        <button
          type="button"
          onClick={onFinish}
          className="mt-7 inline-flex min-h-[36px] items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-1 text-[10px] font-bold uppercase tracking-[0.24em] text-white/60 transition hover:border-amber-400/40 hover:bg-amber-500/10 hover:text-amber-300"
        >
          Skip Intro
        </button>
      </div>

      <style>{`
        @keyframes preloaderOrbit {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes preloaderRise {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes preloaderBar {
          0% { width: 0%; }
          100% { width: 100%; }
        }

        .preloader-orbit {
          animation: preloaderOrbit 3.4s linear infinite;
        }

        .preloader-mark {
          animation: preloaderRise 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        .preloader-text {
          animation: preloaderRise 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;
        }

        .preloader-sub {
          animation: preloaderRise 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both;
        }

        .preloader-progress {
          animation: preloaderBar 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .preloader-orbit,
          .preloader-mark,
          .preloader-text,
          .preloader-sub,
          .preloader-progress {
            animation: none;
          }
          .preloader-progress {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Preloader;