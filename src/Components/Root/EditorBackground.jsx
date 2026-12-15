import React from "react";
import { Clapperboard, Film, Scissors, Sliders, Video } from "lucide-react";

const EditorBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="editor-studio-grid absolute inset-0 opacity-70 dark:opacity-100" />
      <div className="animate-studio-glow absolute -left-32 -top-24 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
      <div className="animate-studio-glow absolute right-[-6rem] top-1/3 h-[28rem] w-[28rem] rounded-full bg-orange-600/15 blur-3xl" />
      <div className="animate-studio-glow absolute bottom-10 left-1/4 h-80 w-80 rounded-full bg-rose-500/10 blur-3xl" />

      <div className="absolute left-5 top-24 hidden h-10 w-10 border-l-2 border-t-2 border-amber-500/25 sm:block" />
      <div className="absolute right-5 top-24 hidden h-10 w-10 border-r-2 border-t-2 border-amber-500/25 sm:block" />
      <div className="absolute bottom-6 left-5 hidden h-10 w-10 border-b-2 border-l-2 border-amber-500/25 sm:block" />
      <div className="absolute bottom-6 right-5 hidden h-10 w-10 border-b-2 border-r-2 border-amber-500/25 sm:block" />

      <div className="absolute left-8 top-28 hidden items-center gap-2 font-mono text-[11px] tracking-widest text-base-content/30 md:flex">
        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
        <span>REC • 00:01:24:08 • 24FPS • LOG-C</span>
      </div>

      <Film
        size={92}
        className="absolute left-[6%] top-[28%] -rotate-12 text-amber-600/[0.06] dark:text-amber-400/[0.09]"
      />
      <Clapperboard
        size={104}
        className="absolute right-[7%] top-[18%] rotate-12 text-orange-600/[0.06] dark:text-orange-400/[0.09]"
      />
      <Scissors
        size={84}
        className="absolute left-[10%] top-[68%] rotate-12 text-red-500/[0.06] dark:text-red-400/[0.08]"
      />
      <Video
        size={96}
        className="absolute right-[9%] top-[62%] -rotate-12 text-amber-600/[0.06] dark:text-amber-400/[0.09]"
      />
      <Sliders
        size={80}
        className="absolute bottom-[12%] left-[46%] text-orange-500/[0.05] dark:text-orange-400/[0.08]"
      />

      <div className="absolute bottom-0 left-0 right-0 flex h-3 items-center gap-1 px-4 opacity-30 dark:opacity-40">
        <div className="h-1.5 w-1/6 rounded-full bg-amber-500/50" />
        <div className="h-1.5 w-1/4 rounded-full bg-orange-500/50" />
        <div className="h-1.5 w-2/12 rounded-full bg-amber-400/50" />
        <div className="h-1.5 w-1/3 rounded-full bg-orange-600/45" />
        <div className="h-1.5 w-1/12 rounded-full bg-red-500/60" />
      </div>
    </div>
  );
};

export default EditorBackground;
