import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Clapperboard, Film, Play } from "lucide-react";
import { editorInfo } from "../../data/portfolioData";

const ROLE_TITLES = [
  "Video Editor",
  "Motion Designer",
  "Visual Storyteller",
];

const HERO_STATS = [
  { value: "400+", label: "Videos Edited" },
  { value: "70+", label: "Clients Worked With" },
  { value: "2+ Yrs", label: "Editing Experience" },
];

const Hero = () => {
  const [imgError, setImgError] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(ROLE_TITLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  const displayName = editorInfo?.name || "Rubaid Alam";
  const displayDescription = editorInfo?.tagline || "";
  const heroPortrait = editorInfo?.heroImage || "/assets/2nd-rubaid.jpeg";

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setTypedText(ROLE_TITLES[0]);
      return;
    }

    const currentFull = ROLE_TITLES[roleIndex % ROLE_TITLES.length];
    let timeout;

    if (!isDeleting && typedText === currentFull) {
      timeout = setTimeout(() => setIsDeleting(true), 1850);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLE_TITLES.length);
    } else {
      const nextText = isDeleting
        ? currentFull.slice(0, typedText.length - 1)
        : currentFull.slice(0, typedText.length + 1);
      timeout = setTimeout(
        () => setTypedText(nextText),
        isDeleting ? 38 : 72
      );
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[620px] w-full max-w-6xl flex-col justify-center overflow-x-clip scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[660px] lg:px-8 lg:py-20"
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -left-24 top-8 h-52 w-52 rounded-full bg-amber-500/[0.07] blur-3xl sm:h-80 sm:w-80" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-52 w-52 rounded-full bg-orange-600/[0.07] blur-3xl sm:h-80 sm:w-80" />

      <div className="relative z-10 grid w-full items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Portrait - Mobile First, Desktop Right */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="group relative flex items-center justify-center p-2 sm:p-3">
            <div className="pointer-events-none absolute -inset-2 rounded-[38px] bg-gradient-to-tr from-amber-500/20 via-orange-500/10 to-transparent blur-2xl transition-all duration-500 group-hover:scale-105 group-hover:from-amber-500/30" />

            <div className="relative h-56 w-56 overflow-hidden rounded-[34px] border border-amber-500/40 bg-neutral-950 shadow-2xl ring-1 ring-inset ring-white/15 transition-all duration-500 group-hover:-translate-y-1 group-hover:rounded-[44px] sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              {!imgError && heroPortrait ? (
                <img
                  src={heroPortrait}
                  alt={displayName}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-900 p-4 text-center">
                  <Film className="h-8 w-8 text-amber-400" />
                  <span className="mt-2 text-xs font-bold text-amber-200">
                    {displayName}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Left Copy - Badge + Intro + Crisp Typewriter Role */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-600 shadow-2xs dark:text-amber-400">
            <Clapperboard size={13} className="text-amber-500" />
            <span>Frame-by-Frame Craft</span>
          </div>

          <p className="mt-4 text-xl font-bold tracking-tight text-base-content/90 sm:text-2xl lg:text-[1.85rem]">
            Hi, I&apos;m{" "}
            <span className="font-extrabold text-base-content underline decoration-amber-500/65 decoration-2 underline-offset-4">
              {displayName}
            </span>
          </p>

          <div className="mt-2 flex min-h-[1.2em] items-center justify-center lg:justify-start">
            <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-amber-500 drop-shadow-[0_2px_18px_rgba(245,158,11,0.25)] dark:text-amber-400 sm:text-5xl lg:text-6xl">
              {typedText}
            </h1>
            <span
              aria-hidden="true"
              className="typewriter-caret ml-1.5 inline-block h-[0.88em] w-[3.5px] rounded-full bg-orange-500"
            />
          </div>

          {/* Active Role Indicators */}
          <div className="mt-3 flex items-center gap-2" aria-hidden="true">
            {ROLE_TITLES.map((title, idx) => {
              const active = idx === roleIndex % ROLE_TITLES.length;
              return (
                <span
                  key={title}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active
                      ? "w-7 bg-gradient-to-r from-amber-500 to-orange-600"
                      : "w-2 bg-base-content/20"
                  }`}
                />
              );
            })}
          </div>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-base-content/75 sm:text-base lg:text-lg">
            {displayDescription}
          </p>

          {/* Always Side-by-Side Buttons (Mobile & Desktop) */}
          <div className="mt-6 flex w-full flex-row items-center justify-center gap-2.5 sm:mt-7 sm:w-auto sm:gap-3.5 lg:justify-start">
            <a
              href="#projects"
              className="btn h-11 flex-1 gap-2 rounded-xl border-none bg-gradient-to-r from-amber-500 to-orange-600 px-4 text-xs font-extrabold text-white shadow-md shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5 sm:h-12 sm:flex-initial sm:px-6 sm:text-sm"
            >
              <Play size={15} fill="currentColor" />
              <span className="whitespace-nowrap">Watch Showreel</span>
            </a>

            <a
              href="#contact"
              className="btn h-11 flex-1 gap-1.5 rounded-xl border border-base-300/90 bg-base-100/85 px-4 text-xs font-extrabold text-base-content backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/60 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-400 sm:h-12 sm:flex-initial sm:gap-2 sm:px-6 sm:text-sm"
            >
              <span className="whitespace-nowrap">Book an Edit</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="relative z-10 mt-9 grid grid-cols-1 gap-2.5 rounded-3xl border border-base-300/85 bg-gradient-to-b from-base-200/90 to-base-200/75 p-2.5 ring-1 ring-inset ring-amber-500/10 backdrop-blur-md sm:mt-10 sm:grid-cols-3 sm:gap-4 sm:p-4">
        {HERO_STATS.map((item) => (
          <div
            key={item.label}
            className="flex flex-col items-center justify-center rounded-2xl border border-base-300/50 bg-base-100/75 px-4 py-3.5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/40 hover:bg-base-100 hover:shadow-sm sm:py-4"
          >
            <div className="text-2xl font-black tracking-tight text-amber-600 dark:text-amber-400 sm:text-3xl">
              {item.value}
            </div>
            <div className="mt-1 text-xs font-semibold text-base-content/70">
              {item.label}
            </div>
          </div>
        ))}
      </div>

      {/* Scroll Pill */}
      <div className="relative z-10 mt-7 flex justify-center sm:mt-8">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="group inline-flex items-center gap-2.5 rounded-full border border-amber-500/35 bg-base-200/90 py-1.5 pl-4 pr-2 text-[11px] font-extrabold uppercase tracking-[0.2em] text-base-content/80 ring-1 ring-inset ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500 hover:text-amber-600 dark:text-amber-300"
        >
          <span>Scroll</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-white transition-transform duration-300 group-hover:scale-105">
            <ArrowDown size={13} className="animate-bounce" />
          </span>
        </a>
      </div>

      <style>{`
        @keyframes caretBlink {
          0%, 49% {
            opacity: 1;
          }
          50%, 100% {
            opacity: 0;
          }
        }

        .typewriter-caret {
          animation: caretBlink 0.9s steps(1, end) infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .typewriter-caret {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;