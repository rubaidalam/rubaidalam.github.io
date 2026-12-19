import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Code2,
  FolderKanban,
  Home,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MessageSquareQuote,
  User,
  X,
} from "lucide-react";
import { editorInfo } from "../../data/portfolioData";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { id: "home", label: "HOME", icon: Home },
  { id: "about", label: "ABOUT", icon: User },
  { id: "services", label: "SERVICES", icon: Layers },
  { id: "skills", label: "SKILLS", icon: Code2 },
  { id: "career", label: "CAREER", icon: Briefcase },
  { id: "projects", label: "PROJECTS", icon: FolderKanban },
  { id: "testimonials", label: "TESTIMONIALS", icon: MessageSquareQuote },
  { id: "contact", label: "CONTACT", icon: Mail },
];

const VideoEditorLogo = ({ sizeClass = "h-11 w-11" }) => {
  return (
    <div
      className={`group/logo relative flex ${sizeClass} shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-amber-500/35`}
    >
      {/* Subtle Inner Frame Border */}
      <span className="pointer-events-none absolute inset-[2px] rounded-[14px] border border-white/25" />

      {/* Rotating Frame Marks + Steady Center Play SVG */}
      <svg
        viewBox="0 0 40 40"
        className="relative h-7 w-7 overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Smooth Rotating Frame / Splice Orbit */}
        <g className="logo-orbit-spin origin-center">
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

        {/* Steady Center Play Triangle */}
        <path
          d="M17.6 14.4L25.6 20L17.6 25.6V14.4Z"
          fill="currentColor"
          className="origin-center transition-transform duration-300 group-hover:scale-110"
        />
      </svg>
    </div>
  );
};

const Navbar = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );

    if (!sections.length) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      ) {
        setActiveSection("contact");
        return;
      }

      let current = "home";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPosition) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileDrawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileDrawerOpen]);

  const handleNavClick = (id) => {
    setActiveSection(id);
    setMobileDrawerOpen(false);
  };

  const whatsappUrl = `https://wa.me/${editorInfo.whatsappNumber}?text=${encodeURIComponent(
    "Hi Rubaid! I visited your portfolio and want to discuss a video editing project."
  )}`;

  return (
    <>
      <header className="sticky top-3 z-40 w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between rounded-2xl border border-base-300/80 bg-base-100/90 px-4 shadow-lg shadow-black/5 backdrop-blur-md transition-all duration-300 lg:h-[4.25rem] lg:rounded-full lg:px-5">
          {/* Left Rotating Video Editor Logo + Name + Role */}
          <a href="#home" className="group flex items-center gap-3">
            <VideoEditorLogo sizeClass="h-11 w-11" />
            <div className="leading-none">
              <div className="flex items-baseline gap-0.5 text-base font-extrabold tracking-tight text-base-content sm:text-lg">
                <span>Rubaid</span>
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-500" />
              </div>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em] text-base-content/50">
                {editorInfo.role}
              </p>
            </div>
          </a>

          {/* Center Pill Navigation Dock (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center rounded-full border border-base-300/70 bg-base-200/75 p-1 lg:flex"
          >
            <ul className="flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`inline-flex items-center justify-center rounded-full px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider transition-all duration-200 xl:px-3 xl:text-[10.5px] ${
                        isActive
                          ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/30"
                          : "text-base-content/65 hover:bg-base-100/80 hover:text-base-content"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Actions: Theme Toggle + HIRE ME Pill CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            <a
              href="#contact"
              className="hidden items-center gap-2 rounded-full bg-neutral px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-neutral-content shadow-sm transition hover:opacity-90 sm:inline-flex"
            >
              <span>HIRE ME</span>
              <ArrowRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => setMobileDrawerOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileDrawerOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-base-300/80 bg-base-200/80 text-base-content/85 transition hover:border-amber-500/40 hover:bg-base-200 lg:hidden"
            >
              {mobileDrawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Drawer with All Sections & Quick Actions */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-sm flex-col justify-between overflow-y-auto rounded-l-3xl border-l border-base-300 bg-base-100 p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-base-300/70 pb-4">
                <div className="flex items-center gap-3">
                  <VideoEditorLogo sizeClass="h-11 w-11" />
                  <div>
                    <p className="text-sm font-extrabold text-base-content">
                      {editorInfo.name}
                    </p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-base-content/55">
                      {editorInfo.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <ThemeToggle />
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    aria-label="Close Menu"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-base-300/80 bg-base-200/80 text-base-content/80 transition hover:bg-base-200"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* Status Pill */}
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 font-bold text-amber-700 dark:text-amber-400">
                  <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                  <span>Available for Projects</span>
                </div>
                <span className="flex items-center gap-1 text-[11px] font-medium text-base-content/65">
                  <MapPin size={12} className="text-amber-500" />
                  {editorInfo.location.split(",")[0]}
                </span>
              </div>

              {/* All Section Navigation Grid */}
              <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-base-content/45">
                Navigation
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-3">
                {NAV_ITEMS.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`relative flex flex-col items-center justify-center gap-2 rounded-2xl border p-3.5 text-center transition-all duration-200 ${
                        isActive
                          ? "border-amber-500 bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/25"
                          : "border-base-300/80 bg-base-200/65 text-base-content/80 hover:border-amber-500/45 hover:bg-base-200"
                      }`}
                    >
                      {isActive && (
                        <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-white" />
                      )}
                      <IconComponent
                        size={20}
                        className={isActive ? "text-white" : "text-amber-500"}
                      />
                      <span className="text-[11px] font-extrabold uppercase tracking-wider">
                        {item.label}
                      </span>
                    </a>
                  );
                })}
              </div>

              {/* Quick Direct Contact Links inside Drawer */}
              <div className="mt-5 grid grid-cols-2 gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-base-300/80 bg-base-200/60 px-3 py-2.5 text-xs font-bold text-base-content/85 transition hover:border-amber-500/45 hover:bg-base-200"
                >
                  <MessageCircle size={15} className="text-amber-500" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${editorInfo.email}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-base-300/80 bg-base-200/60 px-3 py-2.5 text-xs font-bold text-base-content/85 transition hover:border-amber-500/45 hover:bg-base-200"
                >
                  <Mail size={15} className="text-amber-500" />
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* Bottom Primary CTA */}
            <div className="mt-6 space-y-2.5 border-t border-base-300/70 pt-4">
              <a
                href="#contact"
                onClick={() => handleNavClick("contact")}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md shadow-amber-500/25 transition hover:opacity-95"
              >
                <span>HIRE ME</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes logoOrbitSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .logo-orbit-spin {
          animation: logoOrbitSpin 6s linear infinite;
        }
      `}</style>
    </>
  );
};

export default Navbar;