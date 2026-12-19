import React, { useEffect, useState } from "react";
import { ExternalLink, Eye, Quote, ShieldCheck, X } from "lucide-react";
import { testimonials } from "../../data/portfolioData";

const Testimonials = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [activeProof, setActiveProof] = useState(null);
  const [brokenImages, setBrokenImages] = useState({});

  const loopItems =
    testimonials.length > 0 ? [...testimonials, ...testimonials] : [];

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

  const markBroken = (key) => {
    setBrokenImages((prev) => ({ ...prev, [key]: true }));
  };

  useEffect(() => {
    if (!activeProof) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProof(null);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProof]);

  return (
    <>
      <section
        id="testimonials"
        className="mx-auto flex min-h-[640px] w-full max-w-6xl flex-col justify-center scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="w-full">
          {/* Section Header */}
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-amber-500/15 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-amber-600 shadow-2xs dark:text-amber-400">
              <ShieldCheck size={13} className="text-amber-500" />
              <span>Client Feedback</span>
            </span>
            <h2 className="mt-3.5 text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
              What Collaborators Say
            </h2>
            <p className="mt-2.5 text-sm text-base-content/65">
              Hover or hold any card to pause. Click a proof preview to inspect
              the full feedback capture.
            </p>
          </div>

          {/* Right-to-Left Marquee Track */}
          <div
            className="group relative mt-10 overflow-hidden rounded-3xl py-3"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onPointerDown={() => setIsPaused(true)}
            onPointerUp={() => setIsPaused(false)}
            onPointerCancel={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
          >
            {/* Edge Fade Masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-base-100 via-base-100/80 to-transparent sm:w-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-base-100 via-base-100/80 to-transparent sm:w-20" />

            <div
              className="testimonial-track-rtl flex w-max gap-6 pr-6"
              style={{
                animationPlayState:
                  isPaused || activeProof ? "paused" : "running",
              }}
            >
              {loopItems.map((item, index) => {
                const imgKey = `${item.name}-${item.feedbackImage || index}`;
                const hasImage =
                  Boolean(item.feedbackImage) && !brokenImages[imgKey];

                return (
                  <article
                    key={`${item.name}-${index}`}
                    tabIndex={0}
                    className="relative flex w-[320px] shrink-0 select-none flex-col justify-between overflow-hidden rounded-3xl border border-base-300/80 bg-gradient-to-b from-base-200/95 via-base-200/85 to-base-100/90 p-6 shadow-sm ring-1 ring-inset ring-amber-500/10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/55 hover:shadow-[0_22px_48px_rgba(245,158,11,0.16)] focus:border-amber-500/60 focus:outline-none sm:w-[385px]"
                  >
                    {/* Top Gradient Accent & Subtle Radial Glow */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-orange-600 opacity-85" />
                    <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-amber-500/10 blur-2xl" />

                    <div className="relative z-10">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-amber-500/25 bg-amber-500/10 text-amber-600 shadow-2xs dark:text-amber-400">
                        <Quote size={18} />
                      </span>

                      <p className="mt-4 text-sm leading-relaxed text-base-content/90">
                        &ldquo;{item.quote}&rdquo;
                      </p>

                      {hasImage && (
                        <button
                          type="button"
                          onClick={() => setActiveProof(item)}
                          className="group/img relative mt-4 block w-full overflow-hidden rounded-2xl border border-base-300/80 bg-neutral-950 text-left ring-1 ring-inset ring-white/10 transition-colors hover:border-amber-500/50"
                        >
                          <img
                            src={item.feedbackImage}
                            alt={`${item.name} feedback proof`}
                            loading="lazy"
                            onError={() => markBroken(imgKey)}
                            className="h-36 w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-105"
                          />

                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                          <span className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300 backdrop-blur-xs">
                            Verified Proof
                          </span>

                          <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-200 group-hover/img:opacity-100">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-black/85 px-3.5 py-1.5 text-[11px] font-bold text-amber-300 shadow-lg">
                              <Eye size={13} />
                              Inspect Proof
                            </span>
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Author Footer */}
                    <div className="relative z-10 mt-6 flex items-center gap-3.5 border-t border-base-300/75 pt-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-xs font-extrabold tracking-wide text-white shadow-md shadow-amber-500/20 ring-2 ring-amber-400/25">
                        {getInitials(item.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-base-content">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-base-content/65">
                          {item.role}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>

        <style>{`
          @keyframes testimonialMoveRightToLeft {
            0% {
              transform: translate3d(0%, 0, 0);
            }
            100% {
              transform: translate3d(-50%, 0, 0);
            }
          }

          .testimonial-track-rtl {
            animation: testimonialMoveRightToLeft 34s linear infinite;
            will-change: transform;
          }

          @media (prefers-reduced-motion: reduce) {
            .testimonial-track-rtl {
              animation: none;
            }
          }
        `}</style>
      </section>

      {/* Proof Image Lightbox */}
      {activeProof && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProof.name} feedback screenshot`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setActiveProof(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-amber-500/35 bg-base-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-base-300/80 bg-base-200/80 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-base-content">
                  {activeProof.name}
                </p>
                <p className="truncate text-xs text-base-content/65">
                  {activeProof.role}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {activeProof.feedbackImage && (
                  <a
                    href={activeProof.feedbackImage}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-base-300/80 bg-base-100 px-3.5 text-xs font-bold text-base-content/80 transition hover:border-amber-500/50 hover:text-amber-600"
                  >
                    <span>Open Full</span>
                    <ExternalLink size={13} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setActiveProof(null)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-base-300/80 bg-base-100 text-base-content/75 transition hover:border-amber-500/50 hover:text-amber-600"
                  aria-label="Close proof image"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="max-h-[75vh] overflow-auto bg-neutral-950 p-4 sm:p-5">
              <img
                src={activeProof.feedbackImage}
                alt={`${activeProof.name} feedback screenshot`}
                className="mx-auto max-h-[66vh] w-auto rounded-2xl border border-white/10 object-contain shadow-xl"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Testimonials;