"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { HER_NAME, LOADING_MESSAGES } from "@/lib/constants";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const messageTimer = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 850);
    const progressTimer = setInterval(() => {
      setProgress((prev) => Math.min(prev + 2.8, 100));
    }, 45);
    const completeTimer = setTimeout(onComplete, 3000);
    return () => {
      clearInterval(messageTimer);
      clearInterval(progressTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-blush-50 via-cream-100 to-lavender-100"
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.7 }}
    >
      <motion.div
        className="absolute left-[12%] top-[18%] h-20 w-20"
        animate={{ y: [0, -12, 0], rotate: [-6, 6, -6] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Image src="/assets/icon-coffee.png" alt="" fill className="object-contain" sizes="80px" />
      </motion.div>
      <motion.div
        className="absolute right-[14%] top-[22%] h-16 w-16"
        animate={{ y: [0, 10, 0], rotate: [8, -8, 8] }}
        transition={{ duration: 3.4, repeat: Infinity }}
      >
        <Image src="/assets/sticker-to-pujan.png" alt="" fill className="object-contain" sizes="64px" />
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        className="relative h-36 w-36"
      >
        <Image
          src="/assets/sticker-snowglobe-2027.png"
          alt=""
          fill
          className="object-contain"
          sizes="144px"
          priority
        />
      </motion.div>

      <p className="mt-6 font-handwritten text-3xl text-burgundy">
        for {HER_NAME} ✨
      </p>

      <div className="mt-3 h-7 overflow-hidden px-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center text-sm text-burgundy/55"
          >
            {LOADING_MESSAGES[messageIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-5 h-1.5 w-44 overflow-hidden rounded-full bg-blush-100">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-blush-300 to-burgundy-light"
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}
