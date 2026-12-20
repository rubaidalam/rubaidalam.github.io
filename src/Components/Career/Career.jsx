import React, { useEffect, useMemo, useState } from "react";
import {
  Briefcase,
  Building2,
  Calendar,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { careerTimeline } from "../../data/portfolioData";

const resolveAssetPath = (src) => {
  if (!src || typeof src !== "string") return "";
  if (/^(https?:\/\/|data:|blob:)/i.test(src)) return src;
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${src.replace(/^\/+/, "")}`;
};

const OrgLogo = ({ item, isCareer }) => {
  const rawLogoSrc = item?.logo || item?.image || "";
  const logoSrc = useMemo(() => resolveAssetPath(rawLogoSrc), [rawLogoSrc]);
  const [imgFailed, setImgFailed] = useState(false);
  const FallbackIcon = isCareer ? Briefcase : GraduationCap;

  useEffect(() => {
    setImgFailed(false);
  }, [logoSrc]);

  if (logoSrc && !imgFailed) {
    return (
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-amber-500/35 bg-base-100/95 p-1.5 shadow-sm ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:scale-105 group-hover:border-amber-500/70 group-hover:shadow-md group-hover:shadow-amber-500/15 sm:h-16 sm:w-16 sm:p-2">
        <img
          src={logoSrc}
          alt={item.org || item.title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-500/20 via-orange-500/15 to-transparent text-amber-600 shadow-sm ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:scale-105 group-hover:border-amber-500/70 group-hover:shadow-md group-hover:shadow-amber-500/15 dark:text-amber-400 sm:h-16 sm:w-16">
      <FallbackIcon size={22} className="sm:h-6 sm:w-6" />
    </div>
  );
};

const Career = () => {
  const educationItems = useMemo(
    () =>
      careerTimeline.filter((item) => {
        const t = (item?.type || "").toLowerCase();
        return t === "education" || t === "study" || t === "academic";
      }),
    []
  );

  const careerItems = useMemo(
    () =>
      careerTimeline.filter((item) => {
        const t = (item?.type || "").toLowerCase();
        return t === "job" || t === "career" || t === "work" || t === "experience";
      }),
    []
  );

  const [activeTab, setActiveTab] = useState(() =>
    educationItems.length > 0 ? "education" : "career"
  );

  const isEducationTab = activeTab === "education";
  const currentItems = isEducationTab ? educationItems : careerItems;

  return (
    <section
      id="career"
      className="mx-auto flex min-h-[640px] w-full max-w-6xl flex-col justify-center overflow-x-clip scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="w-full min-w-0">
        {/* Top Header + Mobile-Friendly Segmented Switcher */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-600 shadow-2xs dark:text-amber-400">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gradient-to-r from-amber-500 to-orange-500" />
            <span>My Journey</span>
          </span>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-base-content sm:text-4xl">
            Education &amp; Career
          </h2>

          <p className="mt-2 max-w-xl text-xs leading-relaxed text-base-content/70 sm:mt-2.5 sm:text-sm">
            Academic milestones and editing experience presented along a clean
            timeline.
          </p>

          <div
            aria-hidden="true"
            className="mt-4 h-[1px] w-28 bg-gradient-to-r from-transparent via-amber-500/60 to-transparent"
          />

          {/* Segmented Switcher: Education First, Then Career */}
          <div
            role="tablist"
            aria-label="Education and Career Filter"
            className="mt-5 grid w-full max-w-xs grid-cols-2 gap-1.5 rounded-2xl border border-base-300/80 bg-base-200/85 p-1.5 shadow-sm ring-1 ring-inset ring-amber-500/10 backdrop-blur-md sm:mt-6 sm:inline-flex sm:w-auto sm:max-w-none sm:rounded-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isEducationTab}
              onClick={() => setActiveTab("education")}
              className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all duration-250 sm:min-h-0 sm:rounded-full sm:px-5 ${
                isEducationTab
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25"
                  : "text-base-content/70 hover:bg-base-100/80 hover:text-base-content"
              }`}
            >
              <GraduationCap size={14} className="shrink-0" />
              <span>Education</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                  isEducationTab
                    ? "bg-white/20 text-white"
                    : "bg-base-300/70 text-base-content/65"
                }`}
              >
                {educationItems.length}
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isEducationTab}
              onClick={() => setActiveTab("career")}
              className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition-all duration-250 sm:min-h-0 sm:rounded-full sm:px-5 ${
                !isEducationTab
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25"
                  : "text-base-content/70 hover:bg-base-100/80 hover:text-base-content"
              }`}
            >
              <Briefcase size={14} className="shrink-0" />
              <span>Career</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                  !isEducationTab
                    ? "bg-white/20 text-white"
                    : "bg-base-300/70 text-base-content/65"
                }`}
              >
                {careerItems.length}
              </span>
            </button>
          </div>
        </div>

        {/* Connected Vertical Timeline Track */}
        <div key={activeTab} className="relative mt-8 sm:mt-10">
          {currentItems.length === 0 ? (
            <div className="rounded-3xl border border-base-300/80 bg-base-200/75 p-8 text-center text-sm text-base-content/70 sm:p-10">
              No {activeTab} entries added yet.
            </div>
          ) : (
            <div className="relative space-y-4 pl-6 sm:space-y-5 sm:pl-9">
              {/* Animated Vertical Gradient Line */}
              <div
                aria-hidden="true"
                className="career-rail-draw pointer-events-none absolute bottom-6 left-[7px] top-6 w-[2px] origin-top rounded-full bg-gradient-to-b from-amber-500 via-orange-500/70 to-base-300/40 sm:left-[11px]"
              />

              {currentItems.map((item, idx) => {
                const isCurrent =
                  typeof item.period === "string" &&
                  item.period.toLowerCase().includes("present");
                const milestoneIndex = String(idx + 1).padStart(2, "0");

                return (
                  <div
                    key={`${activeTab}-${item.title}-${idx}`}
                    style={{ animationDelay: `${idx * 90}ms` }}
                    className="career-card-enter group relative min-w-0"
                  >
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      className={`career-node-glow absolute -left-[23px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 bg-base-100 shadow-xs transition-all duration-300 group-hover:scale-125 group-hover:border-orange-500 sm:-left-[31px] sm:top-8 sm:h-4 sm:w-4 ${
                        isCurrent
                          ? "border-amber-400 ring-4 ring-amber-500/20"
                          : "border-amber-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full bg-amber-500 ${
                          isCurrent ? "animate-ping" : ""
                        }`}
                      />
                    </span>

                    {/* Studio Card */}
                    <div
                      className={`relative min-w-0 overflow-hidden rounded-2xl border bg-gradient-to-b from-base-200/95 via-base-200/80 to-base-100/90 p-4 shadow-sm ring-1 ring-inset backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/65 hover:shadow-xl hover:shadow-amber-500/15 sm:rounded-3xl sm:p-6 ${
                        isCurrent
                          ? "border-amber-500/50 ring-amber-500/20"
                          : "border-base-300/85 ring-amber-500/10"
                      }`}
                    >
                      {/* Animated Top Copper Shimmer Line */}
                      <div className="career-shimmer-bar pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-85 transition-opacity duration-300 group-hover:opacity-100" />

                      {/* Subtle Corner Hairline */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-3.5 h-2.5 w-2.5 rounded-tr-sm border-r border-t border-amber-500/35 transition-all duration-300 group-hover:scale-110 group-hover:border-amber-400"
                      />

                      {/* Subtle Milestone Watermark */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-3 right-5 select-none font-mono text-4xl font-black tracking-tighter text-amber-500/[0.06] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-amber-500/[0.14] sm:text-5xl"
                      >
                        {milestoneIndex}
                      </span>

                      {/* Subtle Ambient Corner Glow on Hover */}
                      <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-br from-amber-500/15 to-orange-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                      <div className="relative flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                        {/* Left: Logo + Degree/Role + Institution + Location */}
                        <div className="flex min-w-0 items-start gap-3.5 sm:items-center sm:gap-5">
                          <OrgLogo item={item} isCareer={!isEducationTab} />

                          <div className="min-w-0 flex-1">
                            {/* Period on Mobile */}
                            {item.period && (
                              <div className="mb-1.5 flex flex-wrap items-center gap-1.5 sm:hidden">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-amber-700 dark:text-amber-400">
                                  {isCurrent && (
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                                  )}
                                  <Calendar
                                    size={11}
                                    className="shrink-0 text-amber-500"
                                  />
                                  <span>{item.period}</span>
                                </span>
                                {isCurrent && (
                                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-300">
                                    Active
                                  </span>
                                )}
                              </div>
                            )}

                            <h3 className="break-words text-base font-extrabold leading-snug tracking-tight text-base-content transition-colors duration-200 group-hover:text-amber-600 dark:group-hover:text-amber-400 sm:text-xl">
                              {item.title}
                            </h3>

                            {item.org && (
                              <p className="mt-1 flex items-start gap-1.5 text-xs font-semibold leading-snug text-base-content/85 sm:items-center sm:text-sm">
                                <Building2
                                  size={14}
                                  className="mt-0.5 shrink-0 text-amber-500 sm:mt-0"
                                />
                                <span className="break-words">{item.org}</span>
                              </p>
                            )}

                            {item.location && (
                              <p className="mt-1 flex items-start gap-1.5 text-[11px] font-medium leading-snug text-base-content/65 sm:items-center sm:text-xs">
                                <MapPin
                                  size={13}
                                  className="mt-0.5 shrink-0 text-amber-500 sm:mt-0"
                                />
                                <span className="break-words">
                                  {item.location}
                                </span>
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Right: Period Pill (Desktop / Tablet) */}
                        {item.period && (
                          <div className="hidden shrink-0 items-center gap-2 sm:flex sm:self-start">
                            {isCurrent && (
                              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                                Active
                              </span>
                            )}
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-bold tracking-tight shadow-2xs transition-colors duration-200 ${
                                isCurrent
                                  ? "border-amber-500/50 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                                  : "border-amber-500/35 bg-amber-500/10 text-amber-700 group-hover:border-amber-500/55 group-hover:bg-amber-500/15 dark:text-amber-400"
                              }`}
                            >
                              {isCurrent && (
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                              )}
                              <Calendar size={13} className="text-amber-500" />
                              <span>{item.period}</span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Optional Description / Highlights */}
                      {item.desc && (
                        <p className="mt-3.5 border-t border-base-300/65 pt-3 text-xs leading-relaxed text-base-content/75 sm:mt-4 sm:pt-3.5 sm:text-sm">
                          {item.desc}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes careerCardRise {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes careerRailDraw {
          0% {
            transform: scaleY(0);
            opacity: 0.25;
          }
          100% {
            transform: scaleY(1);
            opacity: 1;
          }
        }

        @keyframes careerShimmerSweep {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        @keyframes careerNodePulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.35);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(245, 158, 11, 0);
          }
        }

        .career-card-enter {
          opacity: 0;
          animation: careerCardRise 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .career-rail-draw {
          animation: careerRailDraw 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .career-shimmer-bar {
          background: linear-gradient(
            90deg,
            transparent 0%,
            rgba(245, 158, 11, 0.85) 35%,
            rgba(254, 243, 199, 0.95) 50%,
            rgba(234, 88, 12, 0.85) 65%,
            transparent 100%
          );
          background-size: 200% 100%;
          animation: careerShimmerSweep 5.5s ease-in-out infinite;
        }

        .career-node-glow {
          animation: careerNodePulse 3.2s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .career-card-enter,
          .career-rail-draw,
          .career-shimmer-bar,
          .career-node-glow {
            opacity: 1;
            transform: none;
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Career;