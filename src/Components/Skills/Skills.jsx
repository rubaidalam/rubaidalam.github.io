import React, { useMemo, useState } from "react";
import {
  Bot,
  Cpu,
  Image as ImageIcon,
  Scissors,
  Sliders,
  Video,
} from "lucide-react";

const ToolBadgeLogo = ({ toolKey }) => {
  switch (toolKey) {
    case "premiere":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EA77FF]/40 bg-[#1E0038] font-mono text-sm font-black tracking-tight text-[#EA77FF] shadow-inner sm:h-12 sm:w-12 sm:rounded-2xl sm:text-base">
          Pr
        </div>
      );
    case "capcut":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#0B0E11] shadow-inner sm:h-12 sm:w-12 sm:rounded-2xl">
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6 sm:h-7 sm:w-7"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 10.2C7 9.1 8.2 8.5 9.1 9.1L27.8 20.6C28.8 21.2 28.8 22.7 27.8 23.3L24.7 25.2L7 14.3V10.2Z"
              fill="#FFFFFF"
            />
            <path
              d="M7 25.8C7 26.9 8.2 27.5 9.1 26.9L27.8 15.4C28.8 14.8 28.8 13.3 27.8 12.7L24.7 10.8L7 21.7V25.8Z"
              fill="#F59E0B"
              fillOpacity="0.92"
            />
            <path
              d="M15.8 18L21.5 14.5L26.8 17.8L21.5 21.5L15.8 18Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );
    case "after-effects":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D291FF]/40 bg-[#160233] font-mono text-sm font-black tracking-tight text-[#D291FF] shadow-inner sm:h-12 sm:w-12 sm:rounded-2xl sm:text-base">
          Ae
        </div>
      );
    case "claude":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D97757]/45 bg-[#2A1712] text-[#E69A7E] shadow-inner sm:h-12 sm:w-12 sm:rounded-2xl">
          <svg
            viewBox="0 0 32 32"
            className="h-6 w-6 sm:h-7 sm:w-7"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M16 4V28M4 16H28M7.5 7.5L24.5 24.5M24.5 7.5L7.5 24.5"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      );
    case "ai-video":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/35 bg-gradient-to-br from-amber-500/20 to-orange-600/20 text-amber-400 sm:h-12 sm:w-12 sm:rounded-2xl">
          <Video size={20} className="sm:h-[22px] sm:w-[22px]" />
        </div>
      );
    case "ai-image":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/35 bg-gradient-to-br from-amber-500/20 to-orange-600/20 text-amber-400 sm:h-12 sm:w-12 sm:rounded-2xl">
          <ImageIcon size={20} className="sm:h-[22px] sm:w-[22px]" />
        </div>
      );
    case "ai-edit":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/35 bg-gradient-to-br from-amber-500/20 to-orange-600/20 text-amber-400 sm:h-12 sm:w-12 sm:rounded-2xl">
          <Scissors size={20} className="sm:h-[22px] sm:w-[22px]" />
        </div>
      );
    case "ai-auto":
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/35 bg-gradient-to-br from-amber-500/20 to-orange-600/20 text-amber-400 sm:h-12 sm:w-12 sm:rounded-2xl">
          <Cpu size={20} className="sm:h-[22px] sm:w-[22px]" />
        </div>
      );
    default:
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-500/35 bg-amber-500/15 text-amber-400 sm:h-12 sm:w-12 sm:rounded-2xl">
          <Bot size={20} className="sm:h-[22px] sm:w-[22px]" />
        </div>
      );
  }
};

const SOFTWARE_TOOLS = [
  {
    key: "premiere",
    name: "Adobe Premiere Pro",
    category: "Video Editing",
    role: "Timeline & Multi-Cam Cuts",
  },
  {
    key: "capcut",
    name: "CapCut",
    category: "Video Editing",
    role: "Fast Short-Form & Reels",
  },
  {
    key: "after-effects",
    name: "Adobe After Effects",
    category: "Motion Graphics & Animation",
    role: "Keyframes, Compositing & VFX",
  },
  {
    key: "claude",
    name: "Claude",
    category: "AI & Creative Workflow",
    role: "Scripting, Hooks & Ideation",
  },
  {
    key: "ai-video",
    name: "AI Video Generation Tools",
    category: "AI & Creative Workflow",
    role: "Generative B-Roll & Concepts",
  },
  {
    key: "ai-image",
    name: "AI Image Generation Tools",
    category: "AI & Creative Workflow",
    role: "Visual Assets & Storyboards",
  },
  {
    key: "ai-edit",
    name: "AI-Assisted Editing",
    category: "AI & Creative Workflow",
    role: "Pacing, Captions & Cleanup",
  },
  {
    key: "ai-auto",
    name: "AI Workflow Automation",
    category: "AI & Creative Workflow",
    role: "Batch Delivery & Pipelines",
  },
];

const CATEGORIES = [
  "Video Editing",
  "Motion Graphics & Animation",
  "AI & Creative Workflow",
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);

  const visibleTools = useMemo(
    () => SOFTWARE_TOOLS.filter((tool) => tool.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="skills"
      className="mx-auto flex w-full max-w-6xl flex-col justify-center overflow-x-clip scroll-mt-24 px-3.5 py-11 sm:px-6 sm:py-16 lg:min-h-[640px] lg:px-8 lg:py-20"
    >
      <div className="w-full">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400 sm:px-4 sm:text-[11px] sm:tracking-[0.2em]">
            <Sliders size={12} className="shrink-0 text-amber-500" />
            <span>Software &amp; Tools</span>
          </span>

          <h2 className="mt-3 text-2xl font-black tracking-tight text-base-content sm:text-3xl lg:text-4xl">
            Production Stack
          </h2>

          <p className="mt-1.5 text-xs text-base-content/65 sm:text-sm md:text-base">
            Precision editing suites paired with modern AI pipelines.
          </p>

          {/* Responsive Category Switcher */}
          <div className="mt-5 grid w-full grid-cols-1 gap-1.5 rounded-2xl border border-base-300/80 bg-base-200/80 p-1.5 ring-1 ring-inset ring-amber-500/10 backdrop-blur-md sm:mx-auto sm:inline-flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-center sm:rounded-full">
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const count = SOFTWARE_TOOLS.filter(
                (item) => item.category === category
              ).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all duration-200 sm:min-h-0 sm:w-auto sm:justify-center sm:rounded-full sm:px-4 sm:py-1.5 ${
                    isSelected
                      ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25"
                      : "text-base-content/75 hover:bg-base-100/75 hover:text-base-content"
                  }`}
                >
                  <span className="truncate">{category}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-base-300/65 text-base-content/65"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tools Grid */}
        <div
          key={activeCategory}
          className="mt-6 grid grid-cols-1 gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-4 lg:mt-10 lg:grid-cols-3 lg:gap-5"
        >
          {visibleTools.map((tool, index) => {
            const serial = String(index + 1).padStart(2, "0");

            return (
              <article
                key={tool.name}
                style={{ animationDelay: `${index * 55}ms` }}
                className="skill-card-enter group relative flex min-w-0 items-center gap-3.5 overflow-hidden rounded-2xl border border-base-300/80 bg-gradient-to-b from-base-200/95 via-base-200/80 to-base-100/90 p-3.5 shadow-sm ring-1 ring-inset ring-amber-500/15 transition-all duration-300 sm:gap-4 sm:rounded-3xl sm:p-5 lg:backdrop-blur-md lg:hover:-translate-y-1.5 lg:hover:border-amber-500/60 lg:hover:shadow-[0_20px_44px_rgba(245,158,11,0.15)]"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-orange-600 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-amber-500/10 blur-2xl transition-all duration-500 lg:group-hover:scale-125 lg:group-hover:bg-orange-500/15" />

                <div className="relative z-10 shrink-0 transition-transform duration-300 lg:group-hover:scale-105">
                  <ToolBadgeLogo toolKey={tool.key} />
                </div>

                <div className="relative z-10 min-w-0 flex-1">
                  <span className="block truncate font-mono text-[10px] font-bold uppercase tracking-wider text-amber-600/80 dark:text-amber-400/80">
                    {serial} · {tool.category}
                  </span>

                  <h3 className="mt-0.5 truncate text-sm font-extrabold tracking-tight text-base-content transition-colors duration-200 group-hover:text-amber-600 dark:group-hover:text-amber-400 sm:text-base">
                    {tool.name}
                  </h3>

                  <p className="mt-0.5 truncate text-xs font-medium text-base-content/65">
                    {tool.role}
                  </p>

                  <div className="mt-2.5 h-[2px] w-7 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 transition-all duration-300 sm:w-8 lg:group-hover:w-16" />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes skillCardRise {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .skill-card-enter {
          opacity: 0;
          animation: skillCardRise 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .skill-card-enter {
            opacity: 1;
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;