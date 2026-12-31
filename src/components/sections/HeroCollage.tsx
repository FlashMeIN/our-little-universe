"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FloatingAsset } from "@/components/ui/FloatingAsset";
import { HER_NAME, HIS_NAME, YEAR } from "@/lib/constants";

export function HeroCollage() {
  return (
    <section className="paper-grain relative min-h-[100dvh] overflow-hidden px-4 pb-16 pt-8 sm:px-8">
      {/* Ambient blobs */}
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blush-200/50 blur-3xl" />
      <div className="absolute -right-16 top-1/3 h-80 w-80 rounded-full bg-lavender-200/40 blur-3xl" />

      {/* Floating collage assets */}
      <FloatingAsset
        src="/assets/sticker-to-pujan.png"
        alt={`To ${HER_NAME}`}
        priority
        style={{ top: "6%", left: "4%", width: "18%", rotate: -8, zIndex: 20, delay: 0.1, parallax: 30 }}
      />
      <FloatingAsset
        src="/assets/sticker-happy-new-year-cloud.png"
        alt="Happy New Year 2027"
        priority
        style={{ top: "4%", right: "3%", width: "28%", rotate: 6, zIndex: 18, delay: 0.2, parallax: 40 }}
      />
      <FloatingAsset
        src="/assets/couple-wink-cuddle.png"
        alt="Wink cuddle"
        priority
        style={{ top: "18%", left: "2%", width: "26%", rotate: -10, zIndex: 12, delay: 0.25, parallax: 50 }}
      />
      <FloatingAsset
        src="/assets/couple-new-year-fireworks.png"
        alt="Fireworks night"
        style={{ top: "16%", right: "2%", width: "30%", rotate: 8, zIndex: 12, delay: 0.35, parallax: 45 }}
      />
      <FloatingAsset
        src="/assets/icon-coffee.png"
        alt="Coffee"
        style={{ top: "48%", left: "6%", width: "10%", rotate: -12, zIndex: 22, delay: 0.45, parallax: 60 }}
      />
      <FloatingAsset
        src="/assets/icon-camera-heart.png"
        alt="Camera heart"
        style={{ top: "52%", right: "8%", width: "12%", rotate: 14, zIndex: 22, delay: 0.5, parallax: 55 }}
      />
      <FloatingAsset
        src="/assets/sticker-snowglobe-2027.png"
        alt="2027 snowglobe"
        style={{ bottom: "8%", right: "4%", width: "22%", rotate: -4, zIndex: 16, delay: 0.55, parallax: 35 }}
      />
      <FloatingAsset
        src="/assets/sticker-jar-of-hearts.png"
        alt="Jar of hearts"
        style={{ bottom: "10%", left: "3%", width: "18%", rotate: 7, zIndex: 16, delay: 0.6, parallax: 40 }}
      />

      {/* Center composition */}
      <div className="relative z-30 mx-auto flex min-h-[88dvh] max-w-3xl flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-blush-200/80 bg-cream-50/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-burgundy/70 backdrop-blur-sm dark:border-burgundy/40 dark:bg-warm-gray-800/80 dark:text-blush-200"
        >
          {HER_NAME} × {HIS_NAME} · {YEAR}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="relative mb-5 h-28 w-72 sm:h-36 sm:w-96"
        >
          <Image
            src="/assets/sticker-happy-new-year-2027.png"
            alt="Happy New Year 2027"
            fill
            priority
            className="object-contain drop-shadow-lg"
            sizes="384px"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.4 }}
          className="font-handwritten text-5xl leading-[0.95] text-burgundy dark:text-blush-100 sm:text-7xl"
        >
          Happy New Year,
          <br />
          Mi Amor! <span className="inline-block animate-heartbeat">❤️</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 max-w-lg text-base leading-relaxed text-warm-gray-500 dark:text-blush-100/85 sm:text-lg"
        >
          365 new days, 365 new chances to annoy you, steal your kisses, make
          you laugh and fall for you all over again.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -4 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="relative mt-8 h-56 w-48 sm:h-72 sm:w-60"
        >
          <div className="polaroid h-full w-full rotate-[-3deg]">
            <span className="tape -top-2 left-8 rotate-[-8deg]" />
            <span className="relative block h-[78%] w-full overflow-hidden">
              <Image
                src="/assets/couple-kissy-selfie.png"
                alt="Us being cute"
                fill
                priority
                className="object-cover"
                sizes="240px"
              />
            </span>
            <span className="mt-2 block font-handwritten text-xl text-burgundy dark:text-blush-100">
              our little universe ✨
            </span>
          </div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm font-semibold text-cream-50 shadow-lg shadow-blush-300/40 transition hover:scale-[1.03] active:scale-95"
        >
          Open our scrapbook 💌
        </motion.a>
      </div>
    </section>
  );
}
