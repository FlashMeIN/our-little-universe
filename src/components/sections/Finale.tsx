"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { HER_NAME, HIS_NAME, YEAR } from "@/lib/constants";
import { FloatingAsset } from "@/components/ui/FloatingAsset";

export function Finale() {
  return (
    <section id="ending" className="paper-grain relative overflow-hidden pb-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blush-100/40 to-lavender-100/50" />

      <FloatingAsset
        src="/assets/couple-new-year-fireworks.png"
        alt="Fireworks"
        style={{ top: "10%", left: "-4%", width: "26%", rotate: -8, delay: 0.1, parallax: 40 }}
      />
      <FloatingAsset
        src="/assets/banner-happy-new-year-2027.png"
        alt="Banner"
        style={{ top: "8%", right: "2%", width: "24%", rotate: 5, delay: 0.15, parallax: 30 }}
      />
      <FloatingAsset
        src="/assets/icon-coffee.png"
        alt=""
        style={{ bottom: "18%", left: "8%", width: "9%", rotate: -16, delay: 0.2, parallax: 50 }}
      />
      <FloatingAsset
        src="/assets/icon-camera-heart.png"
        alt=""
        style={{ bottom: "16%", right: "10%", width: "11%", rotate: 12, delay: 0.25, parallax: 45 }}
      />

      <div className="section-wrap relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto h-56 w-56 sm:h-72 sm:w-72"
        >
          <Image
            src="/assets/sticker-snowglobe-2027.png"
            alt={`${YEAR} snowglobe`}
            fill
            className="object-contain drop-shadow-2xl"
            sizes="288px"
          />
          <motion.div
            className="pointer-events-none absolute inset-0"
            animate={{ rotate: [0, 2, -2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 font-handwritten text-4xl text-burgundy dark:text-blush-100 sm:text-6xl"
        >
          Same us, more memories
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-warm-gray-500 dark:text-blush-100/85 sm:text-base"
        >
          Happy New Year, mi amor. Here&apos;s to another year of us — soft,
          silly, and a little bit troublesome in the best way. 🎆
        </motion.p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
          <motion.div
            whileHover={{ rotate: -6, scale: 1.05 }}
            className="polaroid w-40 rotate-[-4deg] sm:w-48"
          >
            <span className="tape left-6 top-0" />
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/assets/couple-wink-cuddle.png"
                alt=""
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
          </motion.div>
          <motion.div
            whileHover={{ rotate: 5, scale: 1.05 }}
            className="polaroid w-40 rotate-[5deg] sm:w-48"
          >
            <span className="tape right-6 top-0 rotate-[8deg]" />
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/assets/couple-kissy-selfie.png"
                alt=""
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 inline-flex flex-col items-center gap-2"
        >
          <div className="relative h-16 w-40">
            <Image
              src="/assets/sticker-i-heart-sp.png"
              alt="I heart SP"
              fill
              className="object-contain"
              sizes="160px"
            />
          </div>
          <p className="font-handwritten text-2xl text-burgundy dark:text-blush-100">
            Forever your favourite notification 📱💕
          </p>
          <p className="text-xs tracking-wide text-burgundy/50 dark:text-blush-200/60">
            Made with doodles & sticky notes — for {HER_NAME}, from {HIS_NAME}
          </p>
        </motion.div>

        <div className="mt-10 flex justify-center gap-2 text-2xl">
          {["❤️", "✨", "🧸", "💋", "🍜", "🎆"].map((e, i) => (
            <motion.span
              key={e}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.12 }}
            >
              {e}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
