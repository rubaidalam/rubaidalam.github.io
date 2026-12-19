import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Film,
  Mail,
  MapPin,
  MessageCircle,
  RotateCw,
  Sparkles,
} from "lucide-react";
import { editorInfo } from "../../data/portfolioData";
import contactPortrait from "/assets/3rd-rubaid.jpeg";

const WHY_WORK_WITH_ME = [
  "Storytelling-Focused Editing",
  "Audience Retention Strategy",
  "Creative Visual Direction",
  "Professional Motion Graphics",
  "Engaging Sound Design",
  "Attention to Every Detail",
  "Modern AI-Assisted Workflow",
  "Reliable Communication",
  "On-Time Project Delivery",
];

const useRevealOnScroll = (threshold = 0.15) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
};

const Contact = () => {
  const [sectionRef, isVisible] = useRevealOnScroll(0.15);
  const [imgError, setImgError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const cleanWhatsapp = String(editorInfo?.whatsappNumber || "").replace(
    /[^\d]/g,
    ""
  );
  const whatsappHref = cleanWhatsapp ? `https://wa.me/${cleanWhatsapp}` : "#";
  const mailHref = editorInfo?.email ? `mailto:${editorInfo.email}` : "#";

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!editorInfo?.email) return;

    try {
      await navigator.clipboard.writeText(editorInfo.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="mx-auto flex w-full max-w-6xl flex-col justify-center overflow-x-clip scroll-mt-24 px-3.5 py-12 sm:px-6 sm:py-16 lg:min-h-[600px] lg:px-8 lg:py-20"
    >
      <div className="contact-flip-scene w-full">
        <div
          className={`contact-flip-card grid w-full ${
            isFlipped ? "is-flipped" : ""
          }`}
        >
          {/* FRONT PAGE: Existing Contact Layout */}
          <div
            aria-hidden={isFlipped}
            className="contact-flip-face relative overflow-hidden rounded-3xl border border-amber-500/25 bg-gradient-to-br from-base-200/95 via-base-200/85 to-base-100/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.16)] ring-1 ring-inset ring-white/10 backdrop-blur-md sm:p-8 lg:p-11"
          >
            {/* Top Cinema Amber-Copper Accent & Left Page Spine */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-orange-600 opacity-95" />
            <div className="pointer-events-none absolute inset-y-6 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-amber-500/70 via-orange-500/35 to-transparent" />

            {/* Subtle Ambient Glows */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-500/12 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-60 w-60 rounded-full bg-orange-600/10 blur-3xl" />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Clean Portrait Image Only */}
              <div
                className={`lg:col-span-5 transition-all duration-700 ease-out ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                <div className="relative mx-auto max-w-[340px] sm:max-w-sm">
                  <div className="pointer-events-none absolute -inset-2.5 rounded-[2.1rem] bg-gradient-to-tr from-amber-500/25 via-orange-500/12 to-transparent blur-xl" />

                  <div className="group relative overflow-hidden rounded-3xl border border-amber-500/35 bg-neutral-950 shadow-2xl shadow-black/25 ring-1 ring-inset ring-white/15">
                    <div className="aspect-[4/5] w-full overflow-hidden">
                      {!imgError && contactPortrait ? (
                        <img
                          src={contactPortrait}
                          alt={editorInfo?.name || "Rubaid Alam"}
                          onError={() => setImgError(true)}
                          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out lg:group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-neutral-900 via-amber-950/35 to-neutral-950 p-6 text-center">
                          <Film className="h-10 w-10 text-amber-400" />
                          <span className="mt-3 text-sm font-bold text-amber-200">
                            {editorInfo?.name || "Rubaid Alam"}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-3 text-[10px] font-mono font-bold uppercase tracking-widest text-amber-200/90">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                        <span>Bookings Open</span>
                      </span>
                      <span>Master Cut</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Collaboration Copy & Info Cards */}
              <div className="min-w-0 lg:col-span-7">
                <div
                  className={`transition-all duration-700 delay-100 ease-out ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                      <Sparkles size={12} className="text-amber-500" />
                      <span>Contact</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setIsFlipped(true)}
                      aria-pressed={isFlipped}
                      className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/45 bg-gradient-to-r from-amber-500/15 to-orange-500/15 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-700 shadow-xs transition hover:-translate-y-0.5 hover:border-amber-500 hover:from-amber-500 hover:to-orange-600 hover:text-white dark:text-amber-300"
                    >
                      <RotateCw size={13} />
                      <span>Why Work With Me?</span>
                    </button>
                  </div>

                  <h2 className="mt-3.5 text-2xl font-black uppercase tracking-tight text-base-content sm:text-3xl lg:text-4xl">
                    LET&apos;S WORK TOGETHER
                  </h2>

                  <div className="mt-3 max-w-xl space-y-2.5 text-sm leading-relaxed text-base-content/80 sm:text-base">
                    <p className="font-semibold text-base-content">
                      Have a project in mind? Let&apos;s bring your vision to
                      life.
                    </p>
                    <p>
                      Whether you need a professional video editor, a motion
                      designer, or a creative partner for your next project,
                      I&apos;m ready to collaborate.
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-3">
                  {/* WhatsApp */}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group/item flex min-w-0 items-center justify-between gap-3.5 rounded-2xl border border-base-300/85 bg-base-100/85 p-3.5 shadow-2xs transition-all duration-500 delay-150 ease-out hover:border-amber-500/60 hover:bg-base-100 hover:shadow-lg hover:shadow-amber-500/10 sm:p-4 lg:hover:-translate-y-0.5 ${
                      isVisible
                        ? "translate-x-0 opacity-100"
                        : "translate-x-6 opacity-0"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-600 ring-1 ring-inset ring-amber-500/30 transition-all duration-300 dark:text-amber-400 sm:h-12 sm:w-12 lg:group-hover/item:scale-105 lg:group-hover/item:from-amber-500 lg:group-hover/item:to-orange-600 lg:group-hover/item:text-white">
                        <MessageCircle size={20} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/55 sm:text-[11px]">
                          WhatsApp
                        </div>
                        <div className="truncate text-sm font-bold text-base-content sm:text-base">
                          +{cleanWhatsapp || editorInfo?.whatsappNumber}
                        </div>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-base-content/45 transition-transform duration-300 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:text-amber-500"
                    />
                  </a>

                  {/* Email */}
                  <div
                    className={`group/item flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-base-300/85 bg-base-100/85 p-3.5 shadow-2xs transition-all duration-500 delay-200 ease-out hover:border-amber-500/60 hover:bg-base-100 hover:shadow-lg hover:shadow-amber-500/10 sm:p-4 lg:hover:-translate-y-0.5 ${
                      isVisible
                        ? "translate-x-0 opacity-100"
                        : "translate-x-6 opacity-0"
                    }`}
                  >
                    <a
                      href={mailHref}
                      className="flex min-w-0 flex-1 items-center gap-3.5 sm:gap-4"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-600 ring-1 ring-inset ring-amber-500/30 transition-all duration-300 dark:text-amber-400 sm:h-12 sm:w-12 lg:group-hover/item:scale-105 lg:group-hover/item:from-amber-500 lg:group-hover/item:to-orange-600 lg:group-hover/item:text-white">
                        <Mail size={20} />
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/55 sm:text-[11px]">
                          Email
                        </div>
                        <div className="truncate text-sm font-bold text-base-content sm:text-base">
                          {editorInfo?.email}
                        </div>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-base-300/85 bg-base-200/80 px-2.5 text-xs font-bold text-base-content/75 transition hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
                      aria-label="Copy Email"
                      title="Copy email"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={15} className="text-amber-500" />
                          <span className="hidden sm:inline">Copied</span>
                        </>
                      ) : (
                        <Copy size={15} />
                      )}
                    </button>
                  </div>

                  {/* Location */}
                  <div
                    className={`group/item flex min-w-0 items-center gap-3.5 rounded-2xl border border-base-300/85 bg-base-100/85 p-3.5 shadow-2xs transition-all duration-500 delay-300 ease-out hover:border-amber-500/60 hover:bg-base-100 hover:shadow-lg hover:shadow-amber-500/10 sm:gap-4 sm:p-4 lg:hover:-translate-y-0.5 ${
                      isVisible
                        ? "translate-x-0 opacity-100"
                        : "translate-x-6 opacity-0"
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-600 ring-1 ring-inset ring-amber-500/30 transition-all duration-300 dark:text-amber-400 sm:h-12 sm:w-12 lg:group-hover/item:scale-105 lg:group-hover/item:from-amber-500 lg:group-hover/item:to-orange-600 lg:group-hover/item:text-white">
                      <MapPin size={20} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-base-content/55 sm:text-[11px]">
                        Location
                      </div>
                      <div className="truncate text-sm font-bold text-base-content sm:text-base">
                        {editorInfo?.location}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BACK PAGE: WHY WORK WITH ME? */}
          <div
            aria-hidden={!isFlipped}
            className="contact-flip-face contact-flip-back relative flex flex-col justify-between overflow-hidden rounded-3xl border border-amber-500/35 bg-gradient-to-br from-base-200/95 via-base-200/85 to-base-100/95 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.2)] ring-1 ring-inset ring-amber-500/15 backdrop-blur-md sm:p-8 lg:p-11"
          >
            {/* Top Cinema Amber-Copper Accent & Right Page Edge */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-orange-600 via-amber-500 to-transparent opacity-95" />
            <div className="pointer-events-none absolute inset-y-6 right-0 w-[3px] rounded-l-full bg-gradient-to-b from-amber-500/70 via-orange-500/35 to-transparent" />
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-amber-500/12 blur-3xl" />

            <div className="relative z-10">
              {/* Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                  <Sparkles size={12} className="text-amber-500" />
                  <span>9 Core Pillars</span>
                </span>

                <button
                  type="button"
                  onClick={() => setIsFlipped(false)}
                  aria-pressed={isFlipped}
                  className="inline-flex items-center gap-1.5 rounded-full border border-base-300/90 bg-base-100/90 px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-base-content transition hover:-translate-y-0.5 hover:border-amber-500/60 hover:text-amber-600 dark:hover:text-amber-400"
                >
                  <ArrowLeft size={13} />
                  <span>Back to Contact</span>
                </button>
              </div>

              <h2 className="mt-4 text-2xl font-black uppercase tracking-tight text-base-content sm:text-3xl lg:text-4xl">
                WHY WORK WITH ME?
              </h2>

              <p className="mt-2 max-w-2xl text-sm text-base-content/75 sm:text-base">
                Every edit is built for pacing, clarity, and measurable viewer
                retention.
              </p>

              {/* 9 Points Grid */}
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                {WHY_WORK_WITH_ME.map((point, index) => (
                  <li
                    key={point}
                    className="group/pill flex items-start gap-3 rounded-2xl border border-base-300/80 bg-base-100/85 p-3.5 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-500/60 hover:bg-base-100 hover:shadow-md hover:shadow-amber-500/10 sm:p-4"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-600 transition-colors group-hover/pill:bg-gradient-to-br group-hover/pill:from-amber-500 group-hover/pill:to-orange-600 group-hover/pill:text-white dark:text-amber-400">
                      <CheckCircle2 size={15} />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-mono text-[10px] font-bold text-amber-600/80 dark:text-amber-400/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-bold leading-snug text-base-content">
                        {point}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Swap & Action Row */}
            <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-base-300/75 pt-5">
              <button
                type="button"
                onClick={() => setIsFlipped(false)}
                className="inline-flex items-center gap-2 rounded-xl border border-base-300/90 bg-base-100/85 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider text-base-content transition hover:border-amber-500/60 hover:text-amber-600 dark:hover:text-amber-400"
              >
                <RotateCw size={14} />
                <span>Swap to Front Page</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-amber-500/25 transition hover:-translate-y-0.5"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .contact-flip-scene {
          perspective: 1700px;
        }

        .contact-flip-card {
          transform-style: preserve-3d;
          transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .contact-flip-card.is-flipped {
          transform: rotateY(180deg);
        }

        .contact-flip-face {
          grid-area: 1 / 1;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .contact-flip-back {
          transform: rotateY(180deg);
        }

        @media (prefers-reduced-motion: reduce) {
          .contact-flip-card {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;