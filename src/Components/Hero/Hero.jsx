import React, { useState } from "react";
import { ArrowDown, ArrowRight, Film, Play } from "lucide-react";
import { editorInfo } from "../../data/portfolioData";

const HERO_STATS = [
  { value: "180+", label: "Videos Edited" },
  { value: "45+", label: "Clients Worked With" },
  { value: "3.5+ Yrs", label: "Editing Experience" },
];

const Hero = () => {
  const [imgError, setImgError] = useState(false);

  const displayName = editorInfo?.name || "Rubaid Alam";
  const displayRole = editorInfo?.role || "Video Editor";
  const displayDescription = editorInfo?.tagline || "";
  const heroPortrait = editorInfo?.heroImage || "/assets/messi.jpg";

  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-[620px] w-full max-w-6xl flex-col justify-center overflow-x-clip scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[660px] lg:px-8 lg:py-20"
    >
      {/* Subtle Responsive Ambient Glows */}
      <div className="pointer-events-none absolute -left-16 top-8 h-40 w-40 rounded-full bg-amber-500/[0.05] blur-3xl sm:-left-24 sm:top-12 sm:h-72 sm:w-72 sm:bg-amber-500/[0.07] lg:h-80 lg:w-80" />
      <div className="pointer-events-none absolute -right-16 bottom-8 h-40 w-40 rounded-full bg-orange-500/[0.05] blur-3xl sm:-right-24 sm:bottom-12 sm:h-72 sm:w-72 sm:bg-orange-500/[0.07] lg:h-80 lg:w-80" />

      <div className="relative z-10 grid w-full items-center gap-7 sm:gap-9 lg:grid-cols-12 lg:gap-12">
        {/* Person Image - Mobile First, Desktop Right */}
        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <div className="group relative flex items-center justify-center p-2 sm:p-3">
            {/* Soft Portrait Glow */}
            <div className="pointer-events-none absolute -inset-1.5 rounded-[42%_58%_54%_46%/44%_38%_62%_56%] bg-amber-500/[0.08] blur-xl transition-all duration-500 ease-out group-hover:scale-105 group-hover:rounded-full group-hover:bg-orange-500/[0.12] sm:-inset-2.5 sm:bg-amber-500/10 sm:blur-2xl" />

            {/* Portrait Frame */}
            <div className="relative h-52 w-52 overflow-hidden rounded-[42%_58%_54%_46%/44%_38%_62%_56%] border-4 border-white/90 bg-neutral-950 ring-1 ring-amber-500/25 transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:rounded-full group-active:scale-[1.03] group-active:rounded-full dark:border-base-100/70 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
              {!imgError && heroPortrait ? (
                <img
                  src={heroPortrait}
                  alt={displayName}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 group-active:scale-105"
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

        {/* Left Text - Medium Intro + Large Catchy Role */}
        <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400 sm:text-[11px]">
            <Film size={12} className="text-amber-500" />
            <span>Welcome to my portfolio</span>
          </div>

          <p className="mt-3.5 text-xl font-bold tracking-tight text-base-content/90 sm:mt-4 sm:text-3xl lg:text-[2.1rem]">
            Hi, I&apos;m{" "}
            <span className="font-extrabold text-amber-600 dark:text-amber-400">
              {displayName}
            </span>
          </p>

          <h1 className="mt-1 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 bg-clip-text text-4xl font-black leading-[1.08] tracking-tight text-transparent sm:mt-1.5 sm:text-5xl lg:text-6xl">
            {displayRole}
          </h1>

          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-base-content/75 sm:mt-4 sm:text-lg">
            {displayDescription}
          </p>

          <div className="mt-6 flex w-full flex-col items-stretch gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#projects"
              className="btn h-12 w-full gap-2.5 rounded-xl border-none bg-gradient-to-r from-amber-500 to-orange-600 px-6 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 sm:w-auto"
            >
              <Play size={16} fill="currentColor" />
              <span>See Recent Edits</span>
            </a>

            <a
              href="#contact"
              className="btn h-12 w-full gap-2 rounded-xl border border-base-300/90 bg-base-100/85 px-6 text-sm font-bold text-base-content transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/60 hover:bg-amber-500/10 hover:text-amber-700 dark:hover:text-amber-400 sm:w-auto"
            >
              <span>Start a Project</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Stats Strip */}
      <div className="relative z-10 mt-8 grid grid-cols-1 gap-2.5 rounded-3xl border border-base-300/85 bg-base-200/85 p-2.5 ring-1 ring-inset ring-amber-500/10 sm:mt-10 sm:grid-cols-3 sm:gap-4 sm:p-4">
        {HERO_STATS.map((item) => (
          <div
            key={item.label}
            className="group/stat flex flex-col items-center justify-center rounded-2xl border border-transparent bg-base-100/70 px-4 py-3.5 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/35 hover:bg-base-100 sm:py-4"
          >
            <div className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-2xl font-black tracking-tight text-transparent dark:from-amber-400 dark:to-orange-400 sm:text-3xl">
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
    </section>
  );
};

export default Hero;