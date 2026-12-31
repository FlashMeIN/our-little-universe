"use client";

import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { useAmbientSound } from "@/hooks/useAmbientSound";

function useTheme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = stored === "dark" || (!stored && prefersDark);
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return { isDark, toggle };
}

export function FloatingControls() {
  const { isDark, toggle: toggleTheme } = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);
  const { toggle: toggleMusic } = useAmbientSound();

  return (
    <div className="fixed bottom-6 left-6 z-40 flex gap-2">
      <button
        onClick={() => setIsPlaying(toggleMusic())}
        aria-label="Toggle music"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/90 text-burgundy shadow-md shadow-blush-100 backdrop-blur-sm active:scale-90 dark:bg-warm-gray-800/80"
      >
        {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
      </button>
      <button
        onClick={toggleTheme}
        aria-label="Toggle theme"
        className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/90 text-burgundy shadow-md shadow-blush-100 backdrop-blur-sm active:scale-90 dark:bg-warm-gray-800/80"
      >
        {isDark ? <Sun size={15} /> : <Moon size={15} />}
      </button>
    </div>
  );
}
