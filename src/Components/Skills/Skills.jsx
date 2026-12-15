import React, { useMemo, useState } from "react";
import { Film, Sliders } from "lucide-react";
import { skills } from "../../data/portfolioData";

const DEFAULT_CATEGORY_ORDER = ["Video & Motion", "Design", "Programming"];

const normalizeCategoryName = (rawCategory) => {
  const cleaned = String(rawCategory || "").trim();
  if (!cleaned) return "Video & Motion";

  const lower = cleaned.toLowerCase();
  if (lower === "video" || lower === "video & motion") return "Video & Motion";
  if (lower === "design") return "Design";
  if (lower === "code" || lower === "programming") return "Programming";

  return cleaned;
};

const normalizeSkill = (rawSkill) => {
  const isObject = typeof rawSkill === "object" && rawSkill !== null;
  const name = isObject ? String(rawSkill.name || "").trim() : String(rawSkill || "").trim();
  const rawCat = isObject
    ? rawSkill.category || rawSkill.group || "Video & Motion"
    : "Video & Motion";
  const category = normalizeCategoryName(rawCat);
  const image = isObject
    ? rawSkill.icon || rawSkill.image || rawSkill.img || ""
    : "";

  return {
    name,
    category,
    image,
  };
};

const SkillCard = ({ skill, index }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(skill.image) && !imgFailed;

  return (
    <div
      style={{ animationDelay: `${index * 45}ms` }}
      className="skill-card-enter group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-base-300/80 bg-base-200/85 px-4 py-4 shadow-xs ring-1 ring-inset ring-white/5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-md hover:shadow-amber-500/10"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-amber-500/75 via-orange-500/75 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Public Folder Image */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-500/30 bg-base-100/85 shadow-2xs transition-transform duration-300 group-hover:scale-110">
        {showImage ? (
          <img
            src={skill.image}
            alt={skill.name}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain p-1.5"
          />
        ) : (
          <Film size={20} className="text-amber-500" />
        )}
      </div>

      {/* Title & Category */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-extrabold tracking-tight text-base-content transition-colors duration-200 group-hover:text-amber-600 dark:group-hover:text-amber-400 sm:text-base">
          {skill.name}
        </h3>
        <p className="mt-0.5 truncate text-xs font-medium text-base-content/65">
          {skill.category}
        </p>
        <div className="mt-2.5 h-[2px] w-7 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 transition-all duration-300 group-hover:w-14" />
      </div>
    </div>
  );
};

const Skills = () => {
  const normalizedSkills = useMemo(
    () => skills.map(normalizeSkill).filter((item) => item.name.length > 0),
    []
  );

  // ডেটায় থাকা সব ক্যাটাগরি অটোমেটিক সংগ্রহ করবে (নতুন ক্যাটাগরি যোগ করলেও কাজ করবে)
  const categories = useMemo(() => {
    const present = Array.from(
      new Set(normalizedSkills.map((item) => item.category))
    );

    const prioritized = DEFAULT_CATEGORY_ORDER.filter((cat) =>
      present.includes(cat)
    );
    const customCategories = present.filter(
      (cat) => !DEFAULT_CATEGORY_ORDER.includes(cat)
    );

    return [...prioritized, ...customCategories];
  }, [normalizedSkills]);

  const [activeCategory, setActiveCategory] = useState(
    () => categories[0] || "Video & Motion"
  );

  const currentCategory = categories.includes(activeCategory)
    ? activeCategory
    : categories[0] || "Video & Motion";

  const visibleSkills = useMemo(
    () =>
      normalizedSkills.filter((item) => item.category === currentCategory),
    [normalizedSkills, currentCategory]
  );

  return (
    <section
      id="skills"
      className="mx-auto flex min-h-[640px] w-full max-w-6xl flex-col justify-center scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="w-full">
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-600 dark:text-amber-400">
            <Sliders size={12} />
            <span>Toolkit &amp; Capabilities</span>
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-base-content sm:text-4xl">
            Software &amp; Workflow Skills
          </h2>

          {/* Dynamic Category Switcher */}
          {categories.length > 1 && (
            <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-base-300/80 bg-base-200/75 p-1.5 backdrop-blur-sm sm:rounded-full">
              {categories.map((cat) => {
                const isSelected = currentCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition-all duration-200 ${
                      isSelected
                        ? "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-sm shadow-amber-500/25"
                        : "text-base-content/70 hover:bg-base-100/70 hover:text-base-content"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Skills Grid */}
        <div
          key={currentCategory}
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleSkills.map((skill, index) => (
            <SkillCard
              key={`${currentCategory}-${skill.name}-${index}`}
              skill={skill}
              index={index}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes skillCardRise {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .skill-card-enter {
          opacity: 0;
          animation: skillCardRise 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default Skills;