import React, { useEffect, useState } from "react";

const DARK_PARTICLES = [
  { left: "8%", top: "18%", size: "3px", delay: "0s", duration: "9s" },
  { left: "18%", top: "72%", size: "2px", delay: "1.5s", duration: "11s" },
  { left: "27%", top: "36%", size: "3px", delay: "3s", duration: "10s" },
  { left: "41%", top: "82%", size: "2px", delay: "0.8s", duration: "12s" },
  { left: "56%", top: "24%", size: "3px", delay: "2.2s", duration: "9.5s" },
  { left: "69%", top: "64%", size: "2px", delay: "4s", duration: "11.5s" },
  { left: "79%", top: "29%", size: "3px", delay: "1.1s", duration: "10.5s" },
  { left: "88%", top: "74%", size: "2px", delay: "2.7s", duration: "13s" },
  { left: "93%", top: "44%", size: "2.5px", delay: "0.4s", duration: "10s" },
  { left: "12%", top: "48%", size: "2px", delay: "3.5s", duration: "12.5s" },
];

const STARS = [
  { left: "11%", top: "12%", size: "1.5px", delay: "0.2s" },
  { left: "22%", top: "21%", size: "2px", delay: "1.4s" },
  { left: "34%", top: "8%", size: "1.5px", delay: "2.1s" },
  { left: "47%", top: "16%", size: "2px", delay: "0.9s" },
  { left: "60%", top: "11%", size: "1.5px", delay: "2.7s" },
  { left: "72%", top: "24%", size: "2px", delay: "1.8s" },
  { left: "89%", top: "18%", size: "1.5px", delay: "0.6s" },
  { left: "6%", top: "34%", size: "2px", delay: "2.4s" },
  { left: "53%", top: "29%", size: "1.5px", delay: "1.1s" },
];

const LIGHT_PETALS = [
  { left: "14%", top: "16%", delay: "0s", duration: "11s" },
  { left: "32%", top: "28%", delay: "2s", duration: "13s" },
  { left: "58%", top: "18%", delay: "1.2s", duration: "12s" },
  { left: "76%", top: "34%", delay: "3.2s", duration: "14s" },
  { left: "88%", top: "22%", delay: "0.6s", duration: "11.5s" },
];

const readCurrentTheme = () => {
  if (typeof document === "undefined") return "dark";
  const attrTheme = document.documentElement.dataset.theme;
  if (attrTheme === "light" || attrTheme === "dark") return attrTheme;
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
};

const EditorBackground = () => {
  const [theme, setTheme] = useState(readCurrentTheme);

  useEffect(() => {
    const syncTheme = (event) => {
      if (event?.detail === "light" || event?.detail === "dark") {
        setTheme(event.detail);
      } else {
        setTheme(readCurrentTheme());
      }
    };

    window.addEventListener("portfolio-theme-change", syncTheme);
    window.addEventListener("storage", syncTheme);

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });

    return () => {
      window.removeEventListener("portfolio-theme-change", syncTheme);
      window.removeEventListener("storage", syncTheme);
      observer.disconnect();
    };
  }, []);

  const isDark = theme === "dark";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden transition-colors duration-500 ${
        isDark ? "bg-[#050710]" : "bg-[#F8F5F0]"
      }`}
    >
      {isDark ? (
        <>
          {/* Deep Anime Night Sky + Copper-Amber Horizon */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 82% 14%, rgba(251, 191, 36, 0.2) 0%, rgba(234, 88, 12, 0.09) 28%, transparent 58%), radial-gradient(circle at 18% 74%, rgba(79, 70, 229, 0.2) 0%, transparent 52%), linear-gradient(180deg, #04060E 0%, #0A091A 44%, #1A0E17 79%, #060509 100%)",
            }}
          />

          {/* Volumetric God Rays */}
          <div
            className="anime-ray-drift absolute -right-24 -top-28 h-[135%] w-[72%] opacity-30 blur-2xl"
            style={{
              background:
                "conic-gradient(from 200deg at 80% 15%, transparent 0deg, rgba(251, 191, 36, 0.24) 18deg, transparent 36deg, rgba(249, 115, 22, 0.16) 56deg, transparent 88deg)",
            }}
          />

          {/* Starfield */}
          {STARS.map((star, idx) => (
            <span
              key={idx}
              className="anime-star-twinkle absolute rounded-full bg-amber-100/85"
              style={{
                left: star.left,
                top: star.top,
                width: star.size,
                height: star.size,
                animationDelay: star.delay,
              }}
            />
          ))}

          {/* Subtle Shooting Star */}
          <span
            className="anime-shooting-star absolute left-[64%] top-[14%] h-[1.5px] w-24 -rotate-[24deg] rounded-full opacity-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(254, 243, 199, 0.95), rgba(251, 191, 36, 0.35), transparent)",
            }}
          />

          {/* Moon & Halo */}
          <div className="absolute right-[10%] top-[9%] h-40 w-40 rounded-full bg-amber-300/15 blur-3xl sm:h-56 sm:w-56" />
          <div className="absolute right-[12.5%] top-[11.5%] h-14 w-14 rounded-full bg-gradient-to-br from-amber-100/50 via-amber-300/15 to-transparent shadow-[0_0_70px_rgba(251,191,36,0.3)] sm:h-20 sm:w-20" />

          {/* Anime Cloud Bands */}
          <svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="anime-cloud-drift absolute inset-x-0 top-[18%] h-44 w-full opacity-35 sm:h-56"
          >
            <path
              d="M0,250 Q180,190 360,235 T720,220 T1080,245 T1440,210 L1440,340 L0,340 Z"
              fill="#312E81"
              fillOpacity="0.4"
            />
            <path
              d="M0,295 Q240,255 480,285 T960,275 T1440,290 L1440,420 L0,420 Z"
              fill="#C2410C"
              fillOpacity="0.25"
            />
          </svg>

          {/* Mountain Mist Band */}
          <div className="pointer-events-none absolute inset-x-0 bottom-20 h-28 bg-gradient-to-t from-amber-500/12 via-indigo-400/5 to-transparent blur-xl" />

          {/* Layered Anime Ridges, Skyline & Wire */}
          <svg
            viewBox="0 0 1440 280"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-36 w-full opacity-85 sm:h-48"
          >
            <path
              d="M0,195 L150,138 L310,176 L490,104 L670,164 L850,96 L1040,158 L1220,116 L1360,166 L1440,140 L1440,280 L0,280 Z"
              fill="#0D0A18"
            />
            <path
              d="M0,228 L120,228 L120,194 L165,194 L165,228 L290,228 L290,180 L330,180 L330,204 L365,204 L365,228 L560,228 L560,174 L615,174 L615,228 L880,228 L880,188 L930,188 L930,228 L1140,228 L1140,168 L1195,168 L1195,210 L1245,210 L1245,228 L1440,228 L1440,280 L0,280 Z"
              fill="#06060A"
            />
            <line
              x1="0"
              y1="152"
              x2="1440"
              y2="124"
              stroke="#FBBF24"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
          </svg>

          {/* Floating Embers */}
          {DARK_PARTICLES.map((p, index) => (
            <span
              key={index}
              className="anime-float-particle absolute rounded-full bg-amber-300/85 shadow-[0_0_12px_rgba(251,191,36,0.72)]"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}

          {/* Subtle Cinema Scanline Texture */}
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(255,255,255,0.45) 0px, rgba(255,255,255,0.45) 1px, transparent 1px, transparent 3px)",
            }}
          />

          {/* Cinema Vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 34%, rgba(2, 3, 7, 0.82) 100%)",
            }}
          />
        </>
      ) : (
        <>
          {/* Golden-Hour Anime Daylight Backdrop */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 82% 12%, rgba(251, 191, 36, 0.25) 0%, rgba(249, 115, 22, 0.1) 36%, transparent 64%), linear-gradient(180deg, #FEFBF6 0%, #F7F1E7 58%, #EFE5D8 100%)",
            }}
          />

          <div
            className="anime-ray-drift absolute -right-20 -top-24 h-[115%] w-[60%] opacity-40 blur-2xl"
            style={{
              background:
                "conic-gradient(from 200deg at 82% 12%, transparent 0deg, rgba(245, 158, 11, 0.18) 20deg, transparent 45deg)",
            }}
          />

          <svg
            viewBox="0 0 1440 260"
            preserveAspectRatio="none"
            className="absolute inset-x-0 bottom-0 h-28 w-full opacity-65 sm:h-36"
          >
            <path
              d="M0,190 Q240,145 480,180 T960,165 T1440,185 L1440,260 L0,260 Z"
              fill="#E7D8C5"
            />
            <path
              d="M0,220 Q300,190 600,218 T1200,204 L1440,218 L1440,260 L0,260 Z"
              fill="#DEC9B0"
            />
          </svg>

          {LIGHT_PETALS.map((petal, index) => (
            <span
              key={index}
              className="anime-float-particle absolute h-2 w-3 rounded-full bg-amber-400/40 blur-[0.4px]"
              style={{
                left: petal.left,
                top: petal.top,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
              }}
            />
          ))}
        </>
      )}

      <style>{`
        @keyframes animeFloat {
          0% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 0.25;
          }
          50% {
            transform: translateY(-26px) translateX(12px) rotate(12deg);
            opacity: 0.85;
          }
          100% {
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 0.25;
          }
        }

        @keyframes animeCloudDrift {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(-24px); }
        }

        @keyframes animeRayDrift {
          0%, 100% { transform: rotate(0deg) scale(1); }
          50% { transform: rotate(-2.5deg) scale(1.04); }
        }

        @keyframes animeStarTwinkle {
          0%, 100% { opacity: 0.25; transform: scale(0.9); }
          50% { opacity: 0.95; transform: scale(1.25); }
        }

        @keyframes animeShootingStar {
          0%, 82%, 100% {
            opacity: 0;
            transform: translate3d(0, 0, 0) rotate(-24deg);
          }
          86% {
            opacity: 0.9;
          }
          95% {
            opacity: 0;
            transform: translate3d(-220px, 95px, 0) rotate(-24deg);
          }
        }

        .anime-float-particle {
          animation-name: animeFloat;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        .anime-cloud-drift {
          animation: animeCloudDrift 18s ease-in-out infinite;
        }

        .anime-ray-drift {
          animation: animeRayDrift 14s ease-in-out infinite;
        }

        .anime-star-twinkle {
          animation: animeStarTwinkle 4.5s ease-in-out infinite;
        }

        .anime-shooting-star {
          animation: animeShootingStar 11s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .anime-float-particle,
          .anime-cloud-drift,
          .anime-ray-drift,
          .anime-star-twinkle,
          .anime-shooting-star {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default EditorBackground;