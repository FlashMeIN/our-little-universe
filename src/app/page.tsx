"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useState } from "react";
import { AboutDesk } from "@/components/sections/AboutDesk";
import { Finale } from "@/components/sections/Finale";
import { HeroCollage } from "@/components/sections/HeroCollage";
import { LoveLetter } from "@/components/sections/LoveLetter";
import { MemoryWall } from "@/components/sections/MemoryWall";
import { NonsenseMuseum } from "@/components/sections/NonsenseMuseum";
import { WishlistScatter } from "@/components/sections/WishlistScatter";
import { FloatingControls } from "@/components/ui/Controls";
import { FloatingHearts } from "@/components/ui/Hearts";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { ReadingProgress } from "@/components/ui/ReadingProgress";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const handleLoadingComplete = useCallback(() => setIsLoading(false), []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loading" onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <>
          <ReadingProgress />
          <FloatingHearts count={16} />
          <FloatingControls />

          <main className="relative overflow-x-hidden">
            <HeroCollage />
            <AboutDesk />
            <MemoryWall />
            <NonsenseMuseum />
            <WishlistScatter />
            <LoveLetter />
            <Finale />
          </main>
        </>
      )}
    </>
  );
}
