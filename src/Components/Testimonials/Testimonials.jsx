import React, { useState } from "react";
import { Quote } from "lucide-react";
import { testimonials } from "../../data/portfolioData";

const Testimonials = () => {
  const [isPaused, setIsPaused] = useState(false);

  const loopItems =
    testimonials.length > 0 ? [...testimonials, ...testimonials] : [];

  const getInitials = (name = "") =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

  return (
    <section
      id="testimonials"
      className="mx-auto flex min-h-[640px] w-full max-w-6xl flex-col justify-center scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="w-full">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            Client Feedback
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
           What Collaborators Say
          </h2>
        </div>

        {/* Right-to-Left Marquee Track (Pauses on Hover, Touch/Pointer Hold, or Focus) */}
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
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-base-100 via-base-100/75 to-transparent sm:w-16" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-base-100 via-base-100/75 to-transparent sm:w-16" />

          <div
            className="testimonial-track-rtl flex w-max gap-6 pr-6"
            style={{
              animationPlayState: isPaused ? "paused" : "running",
            }}
          >
            {loopItems.map((item, index) => (
              <article
                key={`${item.name}-${index}`}
                tabIndex={0}
                className="relative flex w-[310px] shrink-0 select-none flex-col justify-between overflow-hidden rounded-2xl border border-base-300/80 bg-base-200/85 p-6 shadow-sm ring-1 ring-inset ring-white/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-500/50 hover:shadow-[0_18px_40px_rgba(245,158,11,0.14)] focus:border-amber-500/60 focus:outline-none sm:w-[360px]"
              >
                {/* Subtle Top Amber-Copper Accent */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-orange-600 opacity-75" />

                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Quote size={18} />
                  </span>

                  <p className="mt-4 text-sm leading-relaxed text-base-content/85">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-base-300/75 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-xs font-extrabold tracking-wide text-white shadow-sm">
                    {getInitials(item.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-base-content">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-base-content/60">
                      {item.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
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
          animation: testimonialMoveRightToLeft 32s linear infinite;
          will-change: transform;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;