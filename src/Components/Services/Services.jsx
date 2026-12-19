import React from "react";
import {
  ArrowUpRight,
  Clapperboard,
  Film,
  Layers,
  Mic,
  Smartphone,
  Sparkles,
  Wand2,
} from "lucide-react";

const SERVICES_DATA = [
  {
    number: "01",
    title: "Professional Video Editing",
    icon: Film,
    items: [
      "YouTube Long-Form Videos",
      "Talking Head Videos",
      "Documentary-Style Editing",
      "Cinematic Video Editing",
      "Promotional Videos",
      "Trailer Editing",
    ],
  },
  {
    number: "02",
    title: "Motion Graphics & Animation",
    icon: Layers,
    items: [
      "2D Animation",
      "Motion Design",
      "Kinetic Typography",
      "Logo Animation",
      "Infographic Animation",
      "Visual Effects",
    ],
  },
  {
    number: "03",
    title: "SaaS & Explainer Animation",
    icon: Wand2,
    items: [
      "SaaS Product Animation",
      "Software Explainer Videos",
      "Product Demonstrations",
      "UI/UX Animation",
      "Tech Promotional Videos",
    ],
  },
  {
    number: "04",
    title: "Podcast Editing",
    icon: Mic,
    items: [
      "Multi-Camera Podcast Editing",
      "Podcast Highlights",
      "Dynamic Captions",
      "Audio Enhancement",
      "Social Media Podcast Clips",
    ],
  },
  {
    number: "05",
    title: "Social Media Content",
    icon: Smartphone,
    items: [
      "Instagram Reels",
      "YouTube Shorts",
      "TikTok Videos",
      "Facebook Video Content",
      "High-Retention Short-Form Videos",
    ],
  },
  {
    number: "06",
    title: "Creative & Commercial Editing",
    icon: Clapperboard,
    items: [
      "Brand Commercials",
      "Product Advertisements",
      "Cinematic Trailers",
      "Color Grading",
      "Sound Design",
      "AI-Assisted Video Production",
    ],
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="mx-auto flex w-full max-w-6xl flex-col justify-center overflow-x-clip scroll-mt-24 px-3.5 py-10 sm:px-6 sm:py-14 lg:min-h-[640px] lg:px-8 lg:py-20"
    >
      <div className="w-full">
        {/* Section Header */}
        <div className="mx-auto max-w-xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600 dark:text-amber-400 sm:gap-2 sm:px-4 sm:text-[11px] sm:tracking-[0.22em]">
            <Sparkles
              size={12}
              className="shrink-0 text-amber-500 sm:h-[13px] sm:w-[13px]"
            />
            <span>My Services</span>
          </span>

          <h2 className="mt-3 text-2xl font-black tracking-tight text-base-content sm:mt-3.5 sm:text-3xl lg:text-4xl">
            Crafted to Retain
          </h2>

          <p className="mt-1.5 text-sm font-medium text-base-content/70 sm:mt-2 sm:text-base">
            Cuts, motion, and sound built for impact.
          </p>

          <div className="mx-auto mt-3.5 h-[2px] w-12 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 sm:mt-4 sm:w-14" />
        </div>

        {/* Services Grid: 1 col (mobile) -> 2 cols (tablet) -> 3 cols (desktop) */}
        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {SERVICES_DATA.map((service) => {
            const IconComponent = service.icon;
            return (
              <article
                key={service.number}
                className="group relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-base-300/80 bg-gradient-to-b from-base-200/95 via-base-200/80 to-base-100/90 p-4 shadow-sm ring-1 ring-inset ring-amber-500/15 transition-all duration-300 active:scale-[0.99] sm:rounded-3xl sm:p-5 lg:backdrop-blur-md lg:p-6 lg:hover:-translate-y-1 lg:hover:border-amber-500/60 lg:hover:shadow-[0_20px_44px_rgba(245,158,11,0.15)] lg:active:scale-100"
              >
                {/* Top Amber-Copper Accent Line */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-orange-600 opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Subtle Ambient Corner Glow */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-24 w-24 rounded-full bg-amber-500/10 blur-2xl transition-all duration-500 sm:h-32 sm:w-32 lg:group-hover:scale-125 lg:group-hover:bg-orange-500/15" />

                <div className="relative z-10 min-w-0">
                  {/* Card Top Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-gradient-to-br from-amber-500/15 to-orange-500/10 text-amber-600 shadow-2xs transition-transform duration-300 dark:text-amber-400 sm:h-11 sm:w-11 sm:rounded-2xl lg:group-hover:scale-105">
                      <IconComponent size={17} className="sm:h-5 sm:w-5" />
                    </span>

                    <span className="shrink-0 rounded-full border border-amber-500/25 bg-base-100/80 px-2.5 py-0.5 font-mono text-[10px] font-extrabold tracking-widest text-amber-600 dark:text-amber-400 sm:px-3 sm:py-1 sm:text-[11px]">
                      {service.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-3.5 break-words text-[15px] font-extrabold tracking-tight text-base-content sm:mt-5 sm:text-lg">
                    {service.title}
                  </h3>

                  {/* Deliverable List */}
                  <ul className="mt-3 space-y-1.5 text-[13px] text-base-content/80 sm:mt-4 sm:space-y-2 sm:text-sm">
                    {service.items.map((item) => (
                      <li
                        key={item}
                        className="flex min-w-0 items-start gap-2.5 transition-colors duration-200 group-hover:text-base-content/95"
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-amber-500 to-orange-600" />
                        <span className="break-words leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Link */}
                <div className="relative z-10 mt-5 flex items-center justify-between border-t border-base-300/75 pt-3.5 sm:mt-6 sm:pt-4">
                  <a
                    href="#contact"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-600 transition-colors hover:text-orange-500 dark:text-amber-400 sm:text-xs"
                  >
                    <span>Request Service</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;