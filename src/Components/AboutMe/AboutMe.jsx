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

const AboutMe = () => {
  const [imgError, setImgError] = useState(false);

  const aboutPortrait = editorInfo?.aboutImage || "/assets/first-rubaid.jpeg";
  const cvHref = editorInfo?.cvUrl || "#contact";

  const socialLinks = [
    {
      label: "Facebook",
      href: editorInfo?.socials?.facebook || "https://facebook.com",
      icon: Facebook,
    },
    {
      label: "Instagram",
      href: editorInfo?.socials?.instagram || "https://www.instagram.com/rubai.alam.2?dmpr=YzM3YXFtZWhpcnVk",
      icon: Instagram,
    },
    {
      label: "LinkedIn",
      href: editorInfo?.socials?.linkedin || "",
      icon: Linkedin,
    },
  ].filter((item) => Boolean(item.href));

  return (
    <section
      id="about"
      className="mx-auto flex min-h-[640px] w-full max-w-6xl flex-col justify-center scroll-mt-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="relative grid w-full items-center gap-8 overflow-hidden rounded-3xl border border-base-300/80 bg-gradient-to-br from-base-200/90 via-base-200/80 to-base-100/85 p-5 shadow-lg ring-1 ring-inset ring-amber-500/10 backdrop-blur-md sm:gap-10 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
        {/* Subtle Top Amber-Copper Studio Line */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-orange-600 opacity-85" />

        {/* Left Image Frame: Responsive across Mobile, Tablet, Laptop & Desktop */}
        <div className="order-1 mx-auto w-full max-w-[360px] sm:max-w-[420px] lg:order-1 lg:col-span-5 lg:max-w-none">
          <div className="group relative">
            <div className="pointer-events-none absolute -inset-2 rounded-3xl bg-gradient-to-tr from-amber-500/20 via-orange-500/10 to-transparent opacity-75 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative aspect-[4/4.75] w-full overflow-hidden rounded-2xl border border-amber-500/30 bg-neutral-950 shadow-xl ring-1 ring-inset ring-white/10 sm:aspect-[4/4.9] lg:aspect-[5/6]">
              {!imgError && aboutPortrait ? (
                <img
                  src={aboutPortrait}
                  alt={`About ${editorInfo?.name || "Rubai"}`}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-neutral-900 p-6 text-center text-white">
                  <Film className="h-9 w-9 text-amber-400" />
                  <span className="mt-2.5 text-sm font-bold text-amber-200">
                    {editorInfo?.name || "Rubai"}
                  </span>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-3 text-[11px] font-medium text-white/95">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                  <span className="truncate">{editorInfo?.location || "Studio"}</span>
                </span>
                <span className="shrink-0 rounded-full border border-amber-400/30 bg-black/60 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                  70+ Clients
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right About Me Copy */}
        <div className="order-2 lg:order-2 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
              About Me
            </span>
            <span className="rounded-full border border-base-300/80 bg-base-100/75 px-3 py-1 font-mono text-[11px] font-bold text-base-content/70">
              400+ Pieces Delivered
            </span>
          </div>

          <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-base-content/85 sm:text-base">
            <p className="font-medium text-base-content">
              I&apos;m Rubaid, a passionate Video Editor and Motion Designer with 2
              years of hands-on experience.
            </p>

            <p>
              For me, video editing isn&apos;t just about cutting clips or adding
              transitions. It&apos;s about storytelling, capturing attention,
              creating emotions, and delivering a message that connects with the
              audience.
            </p>

            <p>
              I&apos;ve worked with 70+ clients and produced 400+ content pieces
              across different industries, helping brands, creators, and
              businesses bring their ideas to life.
            </p>

            <p className="border-l-2 border-amber-500/70 pl-3.5 font-medium text-base-content/95">
              My goal is simple: Create meaningful, engaging, and visually
              powerful content that stands out.
            </p>
          </div>

          {/* Social Links */}
          {socialLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-base-content/55">
                Follow:
              </span>
              {socialLinks.map((item) => {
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
          )}

          {/* Action Buttons */}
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