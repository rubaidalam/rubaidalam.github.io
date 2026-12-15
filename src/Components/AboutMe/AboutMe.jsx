import React, { useState } from "react";
import {
  ArrowUpRight,
  Download,
  Facebook,
  Film,
  Instagram,
  Linkedin,
} from "lucide-react";
import { editorInfo } from "../../data/portfolioData";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: editorInfo?.socials?.facebook || "https://facebook.com",
    icon: Facebook,
  },
  {
    label: "Instagram",
    href: editorInfo?.socials?.instagram || "https://instagram.com",
    icon: Instagram,
  },
  {
    label: "LinkedIn",
    href: editorInfo?.socials?.linkedin || "",
    icon: Linkedin,
  },
];

const AboutMe = () => {
  const [imgError, setImgError] = useState(false);

  const aboutPortrait = editorInfo?.aboutImage || "/assets/messi.jpg";
  const cvHref = editorInfo?.cvUrl || "#contact";
  const educationText =
    editorInfo?.education || "currently pursuing my studies";

  return (
    <section
      id="about"
      className="mx-auto flex min-h-[640px] w-full max-w-6xl flex-col justify-center scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="relative grid w-full items-center gap-10 overflow-hidden rounded-3xl border border-base-300/80 bg-base-200/80 p-6 shadow-md ring-1 ring-inset ring-white/5 backdrop-blur-md sm:p-10 lg:grid-cols-12 lg:gap-12">
        {/* Subtle Top Amber-Copper Studio Line */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-orange-600 opacity-75" />

        {/* Image Frame: Mobile-এ ওপরে (order-1), Desktop-এ বামে (lg:order-1) */}
        <div className="order-1 lg:order-1 lg:col-span-5">
          <div className="group relative">
            <div className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-amber-500/20 via-orange-500/10 to-transparent opacity-70 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative overflow-hidden rounded-2xl border border-amber-500/25 bg-base-300/40 shadow-xl">
              {!imgError && aboutPortrait ? (
                <img
                  src={aboutPortrait}
                  alt={`About ${editorInfo?.name || "Rubaid Alam"}`}
                  onError={() => setImgError(true)}
                  className="h-[340px] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 sm:h-[360px]"
                />
              ) : (
                <div className="flex h-[340px] w-full flex-col items-center justify-center bg-neutral-900 p-6 text-center text-white sm:h-[360px]">
                  <Film className="h-9 w-9 text-amber-400" />
                  <span className="mt-2.5 text-sm font-bold text-amber-200">
                    {editorInfo?.name || "Rubaid Alam"}
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 py-3 text-[11px] font-medium text-white/90">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  <span>{editorInfo?.location}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* About Me Content: Mobile-এ নিচে (order-2), Desktop-এ ডানে (lg:order-2) */}
        <div className="order-2 lg:order-2 lg:col-span-7">
          <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            About Me
          </span>

          <p className="mt-4 text-sm leading-relaxed text-base-content/85 sm:text-base">
            I&apos;m {editorInfo?.name}, from {editorInfo?.location}, and I am{" "}
            {educationText}. Alongside my studies, I spend a lot of my time
            editing videos and learning new visual storytelling techniques.
          </p>

          <p className="mt-3 text-sm leading-relaxed text-base-content/80 sm:text-base">
            Video editing is genuinely my passion—turning raw clips into a
            smooth, engaging story that holds attention from start to finish. I
            enjoy working on YouTube videos, short-form edits, and creative
            projects where every cut feels natural.
          </p>

          {/* Social Links (Facebook, Instagram, LinkedIn) */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-base-content/55">
              Follow:
            </span>
            {SOCIAL_LINKS.map((item) => {
              const IconComponent = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-base-300/85 bg-base-100/80 text-base-content/75 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/55 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
                >
                  <IconComponent size={16} />
                </a>
              );
            })}
          </div>

          {/* Action Buttons: Work With Me & Download CV (Mobile + Desktop একসাথে পাশাপাশি) */}
          <div className="mt-6 flex flex-nowrap items-center gap-2.5 sm:gap-3.5">
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-3.5 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md shadow-amber-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 sm:gap-2 sm:px-5 sm:text-xs"
            >
              <span>Work With Me</span>
              <ArrowUpRight size={14} className="sm:h-[15px] sm:w-[15px]" />
            </a>

            <a
              href={cvHref}
              download={editorInfo?.cvUrl ? "Rubaid_Alam_CV.pdf" : undefined}
              target={editorInfo?.cvUrl ? "_blank" : undefined}
              rel={editorInfo?.cvUrl ? "noopener noreferrer" : undefined}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-base-300 bg-base-100/85 px-3.5 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-base-content shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/50 hover:bg-base-100 sm:gap-2 sm:px-5 sm:text-xs"
            >
              <Download
                size={14}
                className="text-amber-500 sm:h-[15px] sm:w-[15px]"
              />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;