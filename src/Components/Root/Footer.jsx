import React from "react";
import { ArrowUp, Facebook, Instagram, Mail, MapPin } from "lucide-react";
import { editorInfo } from "../../data/portfolioData";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Skills" },
  { href: "#career", label: "Career" },
  { href: "#projects", label: "Projects" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const CONTACT_EMAIL = "rubaidalam48@gmail.com";

const SOCIAL_LINKS = [
  {
    href: "https://www.facebook.com",
    label: "Facebook",
    icon: Facebook,
    external: true,
  },
  {
    href: "https://www.instagram.com/rubai.alam.2?dmpr=YzM3YXFtZWhpcnVk",
    label: "Instagram",
    icon: Instagram,
    external: true,
  },
  {
    href: `mailto:${CONTACT_EMAIL}`,
    label: "Email",
    icon: Mail,
    external: false,
  },
];

const FooterVideoEditorLogo = () => {
  return (
    <span className="group/logo relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 via-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25 ring-1 ring-amber-300/40 transition-all duration-300 group-hover:scale-105 group-hover:shadow-xl group-hover:shadow-amber-500/35">
      <span className="pointer-events-none absolute inset-[2px] rounded-[14px] border border-white/25" />

      <svg
        viewBox="0 0 40 40"
        className="relative h-7 w-7 overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g className="footer-logo-orbit-spin origin-center">
          <circle
            cx="20"
            cy="20"
            r="13"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="1.4"
          />
          <path
            d="M20 7A13 13 0 0 1 33 20"
            stroke="#FEF3C7"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M20 33A13 13 0 0 1 7 20"
            stroke="#FEF3C7"
            strokeOpacity="0.7"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        <path
          d="M17.6 14.4L25.6 20L17.6 25.6V14.4Z"
          fill="currentColor"
          className="origin-center transition-transform duration-300 group-hover:scale-110"
        />
      </svg>
    </span>
  );
};

const Footer = () => {
  return (
    <footer className="relative z-10 mt-8 border-t border-amber-500/20 bg-base-200/80 text-base-content backdrop-blur-xl">
      {/* Premium Top Amber-Copper Accent Line & Soft Glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-orange-600 opacity-85" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-amber-500/10 to-transparent" />

      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-base-300/75 bg-base-100/55 p-6 shadow-sm ring-1 ring-inset ring-amber-500/10 md:grid-cols-12 md:p-7">
          {/* Left: Brand Identity & Availability */}
          <div className="flex flex-col items-center text-center md:col-span-4 md:items-start md:text-left">
            <a href="#home" className="group inline-flex items-center gap-3.5">
              <FooterVideoEditorLogo />

              <div>
                <span className="text-lg font-black tracking-tight">
                  {editorInfo.name || "Rubaid Alam"}
                </span>
                <p className="text-xs font-semibold tracking-wide text-amber-600 dark:text-amber-400">
                  Video Editor
                </p>
              </div>
            </a>

            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5 text-xs text-base-content/65 md:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-semibold text-amber-700 dark:text-amber-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                Available for Work
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-base-300/70 bg-base-200/70 px-2.5 py-1">
                <MapPin size={12} className="text-amber-500" />
                {editorInfo.location}
              </span>
            </div>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 text-xs font-semibold sm:text-sm md:col-span-5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-2 py-1 text-base-content/75 transition-all duration-200 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Social Icons & Direct Email */}
          <div className="flex flex-col items-center gap-3 md:col-span-3 md:items-end">
            <nav
              aria-label="Social Links"
              className="flex items-center justify-center gap-2.5 md:justify-end"
            >
              {SOCIAL_LINKS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-base-300/80 bg-base-200/80 text-base-content/75 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/55 hover:bg-gradient-to-br hover:from-amber-500/15 hover:to-orange-600/15 hover:text-amber-600 hover:shadow-md hover:shadow-amber-500/15 dark:hover:text-amber-400"
                  >
                    <IconComponent size={18} />
                  </a>
                );
              })}
            </nav>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/5 px-3 py-1 font-mono text-[11px] font-medium text-base-content/75 transition hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400"
            >
              <Mail size={12} className="text-amber-500" />
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 border-t border-base-300/70 pt-6 text-center text-xs text-base-content/60 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {editorInfo.name || "Rubaid Alam"}. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-1.5 rounded-full border border-base-300/80 bg-base-100/70 px-3.5 py-1.5 font-semibold text-base-content/75 transition hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-400"
          >
            <span>Back to top</span>
            <ArrowUp size={13} className="text-amber-500" />
          </a>
        </div>
      </div>

      <style>{`
        @keyframes footerLogoOrbitSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .footer-logo-orbit-spin {
          animation: footerLogoOrbitSpin 6s linear infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer;