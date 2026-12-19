import React from "react";
import { Instagram, Linkedin, Mail, MapPin, Youtube } from "lucide-react";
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

const SOCIAL_LINKS = [
  {
    href: "https://youtube.com",
    label: "YouTube",
    icon: Youtube,
    external: true,
  },
  {
    href: "https://instagram.com",
    label: "Instagram",
    icon: Instagram,
    external: true,
  },
  {
    href: "https://linkedin.com",
    label: "LinkedIn",
    icon: Linkedin,
    external: true,
  },
  {
    href: `mailto:${editorInfo.email}`,
    label: "Email",
    icon: Mail,
    external: false,
  },
];

const FooterVideoEditorLogo = () => {
  return (
    <span className="group/logo relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-amber-500/35">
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
    <footer className="relative z-10 mt-6 border-t border-base-300/80 bg-base-200/85 text-base-content backdrop-blur-md">
      {/* Subtle Top Amber-Copper Accent Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500 to-orange-600 opacity-75" />

      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left: Brand Identity & Availability */}
          <div className="flex flex-col items-center text-center md:col-span-4 md:items-start md:text-left">
            <a href="#home" className="group inline-flex items-center gap-3">
              <FooterVideoEditorLogo />

              <div>
                <span className="text-lg font-extrabold tracking-tight">
                  {editorInfo.name}
                </span>
                <p className="text-xs font-medium text-base-content/70">
                  {editorInfo.fullRole}
                </p>
              </div>
            </a>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs text-base-content/65 md:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 font-semibold text-amber-700 dark:text-amber-400">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                Available for Work
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={13} className="text-amber-500" />
                {editorInfo.location}
              </span>
            </div>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold sm:text-sm md:col-span-5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base-content/75 transition-colors duration-200 hover:text-amber-600 dark:hover:text-amber-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Social & Direct Contact Icons */}
          <nav
            aria-label="Social Links"
            className="flex items-center justify-center gap-2.5 md:col-span-3 md:justify-end"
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
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-base-300/80 bg-base-100/80 text-base-content/75 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-500/50 hover:bg-amber-500/10 hover:text-amber-600 dark:hover:text-amber-400"
                >
                  <IconComponent size={19} />
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 gap-3 border-t border-base-300/70 pt-6 text-center text-xs text-base-content/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {editorInfo.name}. All rights reserved.
          </p>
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