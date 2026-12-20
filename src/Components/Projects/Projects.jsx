import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDownWideNarrow,
  ArrowUpNarrowWide,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Film,
  Layers,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
  X,
} from "lucide-react";
import { mographProjects, projects } from "../../data/portfolioData";

const INITIAL_VISIBLE_COUNT = 4;

const getFallbackThumbnail = (project) => {
  if (project?.thumbnail) return project.thumbnail;
  if (project?.youtubeId) {
    return `https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`;
  }
  return "";
};

const buildCleanEmbedUrl = (youtubeId, { muted = false, loopSingle = false } = {}) => {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: muted ? "1" : "0",
    controls: muted ? "0" : "1",
    modestbranding: "1",
    rel: "0",
    iv_load_policy: "3",
    playsinline: "1",
    disablekb: muted ? "1" : "0",
  });

  if (loopSingle && youtubeId) {
    params.set("loop", "1");
    params.set("playlist", youtubeId);
  }

  return `https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`;
};

const ProjectCard = ({ project, isPreviewActive, onHoverStart, onHoverEnd, onSelect }) => {
  const [thumbSrc, setThumbSrc] = useState(() => getFallbackThumbnail(project));
  const [thumbMissing, setThumbMissing] = useState(
    () => !getFallbackThumbnail(project)
  );

  useEffect(() => {
    const nextThumb = getFallbackThumbnail(project);
    setThumbSrc(nextThumb);
    setThumbMissing(!nextThumb);
  }, [project]);

  const handleImageError = () => {
    const ytFallback = project?.youtubeId
      ? `https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`
      : "";

    if (ytFallback && thumbSrc !== ytFallback) {
      setThumbSrc(ytFallback);
    } else {
      setThumbMissing(true);
    }
  };

  const canHoverPreview = Boolean(project?.youtubeId);
  const showPreviewIframe = isPreviewActive && canHoverPreview;

  return (
    <article
      onMouseEnter={() => canHoverPreview && onHoverStart(project.id)}
      onMouseLeave={() => onHoverEnd(project.id)}
      onClick={() => onSelect(project)}
      className="group relative cursor-pointer overflow-hidden rounded-3xl border border-base-300/85 bg-base-200/85 shadow-sm ring-1 ring-inset ring-amber-500/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/55 hover:shadow-xl hover:shadow-amber-500/15"
    >
      {/* Top Amber-Copper Accent Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-amber-500 via-orange-500 to-transparent opacity-75 transition-opacity duration-300 group-hover:opacity-100" />

      {/* 16:9 Media Frame Only */}
      <div className="relative aspect-video w-full overflow-hidden bg-neutral-950">
        {!thumbMissing && thumbSrc ? (
          <img
            src={thumbSrc}
            alt={project.title || project.category || "Video project"}
            loading="lazy"
            onError={handleImageError}
            className={`h-full w-full object-cover transition-all duration-500 ${
              showPreviewIframe
                ? "scale-105 opacity-0"
                : "opacity-100 group-hover:scale-105"
            }`}
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-amber-950/35 to-neutral-950 px-4 text-center transition-opacity duration-300 ${
              showPreviewIframe ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.16),transparent_68%)]" />
            <span className="relative z-10 mt-14 rounded-full border border-amber-500/25 bg-black/50 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-300/80">
              No Thumbnail Preview
            </span>
          </div>
        )}

        {/* Hover Auto-Play Preview with Sound */}
        {showPreviewIframe && (
          <iframe
            key={project.id}
            src={buildCleanEmbedUrl(project.youtubeId, {
              muted: false,
              loopSingle: true,
            })}
            title={`${project.category || "Video"} preview`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            className="pointer-events-none absolute inset-0 h-full w-full scale-[1.04] object-cover transition-opacity duration-300"
          />
        )}

        {/* Subtle Scrim */}
        <div
          className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
            showPreviewIframe
              ? "bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-100"
              : "bg-gradient-to-t from-black/65 via-black/20 to-black/10 group-hover:from-black/75 group-hover:via-black/30"
          }`}
        />

        {/* Top-Left Category & Live Audio Preview Badge */}
        <div className="pointer-events-none absolute left-3.5 top-3.5 z-10 flex items-center gap-2">
          {project.category && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-sm">
              <Film size={12} className="text-amber-400" />
              <span>{project.category}</span>
            </span>
          )}

          {showPreviewIframe && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
              <Volume2 size={12} className="animate-pulse" />
              <span>Sound On</span>
            </span>
          )}
        </div>

        {/* Center Play Button */}
        <div
          className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center transition-all duration-300 ${
            showPreviewIframe ? "scale-95 opacity-0" : "opacity-100"
          }`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-600/35 ring-4 ring-amber-400/25 transition-transform duration-300 group-hover:scale-110 sm:h-16 sm:w-16">
            <Play size={24} className="ml-0.5 fill-current" />
          </span>
        </div>

        {/* Bottom-Right Duration Pill */}
        {project.duration && (
          <span className="pointer-events-none absolute bottom-3 right-3 z-10 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[11px] font-bold text-white backdrop-blur-xs">
            {project.duration}
          </span>
        )}
      </div>
    </article>
  );
};

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("oldest");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [activeHoverId, setActiveHoverId] = useState(null);
  const [modalState, setModalState] = useState({ list: null, video: null });
  const [replayNonce, setReplayNonce] = useState(0);

  const categories = [
    "All",
    "Cinematic",
    "Podcast",
    "SaaS",
    "Talking Head",
    "Shortform",
    "Motion Graphics",
  ];

  const orderedProjects = useMemo(() => {
    const baseList =
      selectedCategory === "All"
        ? [...projects]
        : projects.filter((p) => p.category === selectedCategory);

    return sortOrder === "newest" ? baseList.reverse() : baseList;
  }, [selectedCategory, sortOrder]);

  const orderedMograph = useMemo(
    () => (sortOrder === "newest" ? [...mographProjects].reverse() : mographProjects),
    [sortOrder]
  );

  const visibleProjects = orderedProjects.slice(0, visibleCount);
  const hasMoreProjects = visibleCount < orderedProjects.length;
  const canShowLess = visibleCount > INITIAL_VISIBLE_COUNT;
  const remainingCount = Math.max(orderedProjects.length - visibleCount, 0);

  const activeVideo = modalState.video;
  const activeList = modalState.list || orderedProjects;

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setActiveHoverId(null);
  };

  const handleSortChange = (order) => {
    setSortOrder(order);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setActiveHoverId(null);
  };

  const handleShowLess = () => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    setActiveHoverId(null);
    const sectionEl = document.getElementById("projects");
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleHoverStart = (id) => {
    if (!activeVideo) {
      setActiveHoverId(id);
    }
  };

  const handleHoverEnd = (id) => {
    setActiveHoverId((current) => (current === id ? null : current));
  };

  const activeIndex = activeVideo
    ? activeList.findIndex((p) => p.id === activeVideo.id)
    : -1;

  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex !== -1 && activeIndex < activeList.length - 1;

  const handleSelectVideo = (project, list) => {
    setActiveHoverId(null);
    setReplayNonce((n) => n + 1);
    setModalState({ list, video: project });
  };

  const handleCloseModal = () => {
    setModalState({ list: null, video: null });
  };

  const handlePrevVideo = () => {
    if (hasPrev) {
      setReplayNonce((n) => n + 1);
      setModalState((prev) => ({
        ...prev,
        video: activeList[activeIndex - 1],
      }));
    }
  };

  const handleNextVideo = () => {
    if (hasNext) {
      setReplayNonce((n) => n + 1);
      setModalState((prev) => ({
        ...prev,
        video: activeList[activeIndex + 1],
      }));
    }
  };

  const handleReplayCurrent = () => {
    setReplayNonce((n) => n + 1);
  };

  useEffect(() => {
    if (!activeVideo) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleCloseModal();
      } else if (e.key === "ArrowLeft" && hasPrev) {
        setReplayNonce((n) => n + 1);
        setModalState((prev) => ({
          ...prev,
          video: activeList[activeIndex - 1],
        }));
      } else if (e.key === "ArrowRight" && hasNext) {
        setReplayNonce((n) => n + 1);
        setModalState((prev) => ({
          ...prev,
          video: activeList[activeIndex + 1],
        }));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo, activeIndex, hasPrev, hasNext, activeList]);

  return (
    <>
      <section
        id="projects"
        className="mx-auto flex min-h-[640px] w-full max-w-6xl flex-col justify-center scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
      >
        <div className="w-full">
          {/* Header */}
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-600 dark:text-amber-400">
              <Sparkles size={12} className="text-amber-500" />
              <span>Featured Projects</span>
            </span>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-base-content sm:text-4xl">
              Selected Works
            </h2>

            {/* Category Filter Pills */}
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-extrabold tracking-wide transition-all duration-250 sm:px-5 ${
                      isActive
                        ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25"
                        : "border border-base-300/85 bg-base-200/80 text-base-content/75 backdrop-blur-md hover:border-amber-500/45 hover:bg-base-100 hover:text-base-content"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Sort Switcher: Old to New First, Then New to Old */}
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-base-300/85 bg-base-200/85 p-1 shadow-2xs ring-1 ring-inset ring-white/5 backdrop-blur-md">
              <button
                type="button"
                onClick={() => handleSortChange("oldest")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 ${
                  sortOrder === "oldest"
                    ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xs"
                    : "text-base-content/70 hover:text-base-content"
                }`}
              >
                <ArrowUpNarrowWide size={13} />
                <span>Old to New</span>
              </button>

              <button
                type="button"
                onClick={() => handleSortChange("newest")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider transition-all duration-200 ${
                  sortOrder === "newest"
                    ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-xs"
                    : "text-base-content/70 hover:text-base-content"
                }`}
              >
                <ArrowDownWideNarrow size={13} />
                <span>New to Old</span>
              </button>
            </div>
          </div>

          {/* Clean Video Grid */}
          {visibleProjects.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-base-300/80 bg-base-200/75 p-10 text-center text-sm text-base-content/70">
              No video projects in this category yet.
            </div>
          ) : (
            <div className="mt-9 grid gap-6 md:grid-cols-2">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isPreviewActive={activeHoverId === project.id}
                  onHoverStart={handleHoverStart}
                  onHoverEnd={handleHoverEnd}
                  onSelect={(item) => handleSelectVideo(item, orderedProjects)}
                />
              ))}
            </div>
          )}

          {/* Load More & Show Less Controls */}
          {(hasMoreProjects || canShowLess) && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {hasMoreProjects && (
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => prev + INITIAL_VISIBLE_COUNT)
                  }
                  className="group/btn inline-flex items-center gap-2.5 rounded-2xl border border-amber-500/45 bg-gradient-to-r from-amber-500/12 via-orange-500/12 to-amber-500/12 px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-amber-700 shadow-sm ring-1 ring-inset ring-amber-500/15 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500 hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-600 hover:text-white hover:shadow-lg hover:shadow-amber-500/25 dark:text-amber-400"
                >
                  <Plus
                    size={16}
                    className="transition-transform duration-300 group-hover/btn:rotate-90"
                  />
                  <span>Load More Videos</span>
                  <span className="rounded-full bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-extrabold text-amber-700 transition-colors group-hover/btn:bg-white/20 group-hover/btn:text-white dark:text-amber-300">
                    +{remainingCount}
                  </span>
                </button>
              )}

              {canShowLess && (
                <button
                  type="button"
                  onClick={handleShowLess}
                  className="inline-flex items-center gap-2 rounded-2xl border border-base-300/90 bg-base-200/85 px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-base-content/80 shadow-sm backdrop-blur-md transition-all duration-250 hover:-translate-y-0.5 hover:border-amber-500/50 hover:bg-base-100 hover:text-amber-600 dark:hover:text-amber-400"
                >
                  <ChevronUp size={16} />
                  <span>Show Less</span>
                </button>
              )}
            </div>
          )}

          {/* Dedicated MoGraph Vault */}
          <div className="mt-16 rounded-3xl border border-amber-500/25 bg-base-200/65 p-5 shadow-sm ring-1 ring-inset ring-amber-500/10 backdrop-blur-md sm:p-7 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                  <Layers size={12} className="text-amber-500" />
                  <span>Dedicated Showcase</span>
                </span>
                <h3 className="mt-2.5 text-xl font-black tracking-tight text-base-content sm:text-2xl">
                  MoGraph Vault
                </h3>
              </div>
              <span className="rounded-full border border-base-300/80 bg-base-100/80 px-3 py-1 font-mono text-xs font-bold text-base-content/70">
                {orderedMograph.length} Cuts
              </span>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {orderedMograph.map((item) => (
                <ProjectCard
                  key={item.id}
                  project={item}
                  isPreviewActive={activeHoverId === item.id}
                  onHoverStart={handleHoverStart}
                  onHoverEnd={handleHoverEnd}
                  onSelect={(selected) => handleSelectVideo(selected, orderedMograph)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full Video Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title || activeVideo.category || "Video player"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-5"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-amber-500/30 bg-base-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-base-300/80 bg-base-200/70 px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                  {activeVideo.category || "Video"}
                </span>

                {activeIndex !== -1 && (
                  <span className="font-mono text-xs font-bold text-base-content/60">
                    {activeIndex + 1} / {activeList.length}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReplayCurrent}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-base-300/80 bg-base-100 text-base-content/75 transition hover:border-amber-500/50 hover:text-amber-600"
                  aria-label="Replay Video"
                  title="Replay current cut"
                >
                  <RotateCcw size={15} />
                </button>

                <button
                  type="button"
                  onClick={handlePrevVideo}
                  disabled={!hasPrev}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-base-300/80 bg-base-100 text-base-content/75 transition hover:border-amber-500/50 hover:text-amber-600 disabled:cursor-not-allowed disabled:opacity-35"
                  aria-label="Previous Video"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleNextVideo}
                  disabled={!hasNext}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-base-300/80 bg-base-100 text-base-content/75 transition hover:border-amber-500/50 hover:text-amber-600 disabled:cursor-not-allowed disabled:opacity-35"
                  aria-label="Next Video"
                >
                  <ChevronRight size={18} />
                </button>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-base-300/80 bg-base-100 text-base-content/75 transition hover:border-amber-500/50 hover:text-amber-600"
                  aria-label="Close Video"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                key={`${activeVideo.id}-${replayNonce}`}
                className="h-full w-full"
                src={buildCleanEmbedUrl(activeVideo.youtubeId, {
                  muted: false,
                  loopSingle: false,
                })}
                title={activeVideo.category || "Video player"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;