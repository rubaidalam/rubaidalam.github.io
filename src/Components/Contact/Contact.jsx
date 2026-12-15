import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Film,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { editorInfo } from "../../data/portfolioData";
import contactPortrait from "/assets/messi.jpg";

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
      className="mx-auto flex min-h-[600px] w-full max-w-6xl flex-col justify-center scroll-mt-24 px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="relative overflow-hidden rounded-3xl border border-base-300/85 bg-base-200/85 p-6 shadow-sm ring-1 ring-inset ring-amber-500/10 backdrop-blur-md sm:p-8 lg:p-11">
        {/* Top Cinema Amber-Copper Accent */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-500 via-orange-500 to-transparent opacity-85" />

        {/* Subtle Ambient Glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clean Portrait Image Only */}
          <div
            className={`lg:col-span-5 transition-all duration-700 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <div className="relative mx-auto max-w-sm">
              <div className="pointer-events-none absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-amber-500/20 via-orange-500/10 to-transparent blur-xl" />

              <div className="group relative overflow-hidden rounded-3xl border border-amber-500/30 bg-neutral-950 shadow-xl shadow-black/15 ring-1 ring-inset ring-white/10">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  {!imgError && contactPortrait ? (
                    <img
                      src={contactPortrait}
                      alt={editorInfo?.name || "Rubaid Alam"}
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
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
              </div>
            </div>
          </div>

          {/* Right Column: Animated Contact Header & Info Cards */}
          <div className="lg:col-span-7">
            <div
              className={`transition-all duration-700 delay-100 ease-out ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
                <Sparkles size={12} className="text-amber-500" />
                <span>Contact</span>
              </span>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
                Let&apos;s Connect
              </h2>

              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-base-content/75 sm:text-base">
                Have a video edit, reel, or grading project in mind? Reach out
                directly through any channel below.
              </p>
            </div>

            <div className="mt-7 space-y-3.5">
              {/* WhatsApp */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`group/item flex items-center justify-between gap-4 rounded-2xl border border-base-300/85 bg-base-100/80 p-4 shadow-2xs transition-all duration-500 delay-150 ease-out hover:-translate-y-0.5 hover:border-amber-500/55 hover:bg-base-100 hover:shadow-lg hover:shadow-amber-500/10 ${
                  isVisible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-6 opacity-0"
                }`}
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-600 ring-1 ring-inset ring-amber-500/25 transition-all duration-300 group-hover/item:scale-105 group-hover/item:from-amber-500 group-hover/item:to-orange-600 group-hover/item:text-white dark:text-amber-400">
                    <MessageCircle size={20} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-base-content/55">
                      WhatsApp
                    </div>
                    <div className="truncate text-sm font-bold text-base-content sm:text-base">
                      +{cleanWhatsapp || editorInfo.whatsappNumber}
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
                className={`group/item flex items-center justify-between gap-3 rounded-2xl border border-base-300/85 bg-base-100/80 p-4 shadow-2xs transition-all duration-500 delay-200 ease-out hover:-translate-y-0.5 hover:border-amber-500/55 hover:bg-base-100 hover:shadow-lg hover:shadow-amber-500/10 ${
                  isVisible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-6 opacity-0"
                }`}
              >
                <a
                  href={mailHref}
                  className="flex min-w-0 flex-1 items-center gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-600 ring-1 ring-inset ring-amber-500/25 transition-all duration-300 group-hover/item:scale-105 group-hover/item:from-amber-500 group-hover/item:to-orange-600 group-hover/item:text-white dark:text-amber-400">
                    <Mail size={20} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-base-content/55">
                      Email
                    </div>
                    <div className="truncate text-sm font-bold text-base-content sm:text-base">
                      {editorInfo.email}
                    </div>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-base-300/85 bg-base-200/75 text-base-content/75 transition hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
                  aria-label="Copy Email"
                  title="Copy email"
                >
                  {copiedEmail ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              {/* Location */}
              <div
                className={`group/item flex items-center gap-4 rounded-2xl border border-base-300/85 bg-base-100/80 p-4 shadow-2xs transition-all duration-500 delay-300 ease-out hover:-translate-y-0.5 hover:border-amber-500/55 hover:bg-base-100 hover:shadow-lg hover:shadow-amber-500/10 ${
                  isVisible
                    ? "translate-x-0 opacity-100"
                    : "translate-x-6 opacity-0"
                }`}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-amber-600 ring-1 ring-inset ring-amber-500/25 transition-all duration-300 group-hover/item:scale-105 group-hover/item:from-amber-500 group-hover/item:to-orange-600 group-hover/item:text-white dark:text-amber-400">
                  <MapPin size={20} />
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-base-content/55">
                    Location
                  </div>
                  <div className="truncate text-sm font-bold text-base-content sm:text-base">
                    {editorInfo.location}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;