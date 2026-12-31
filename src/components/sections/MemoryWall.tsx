"use client";

import { motion } from "framer-motion";
import { Polaroid } from "@/components/ui/Polaroid";
import { FloatingAsset } from "@/components/ui/FloatingAsset";

const WALL = [
  {
    src: "/assets/couple-coffee-date.png",
    caption: "coffee & giggles ☕",
    rotate: -6,
    className: "md:col-start-1 md:row-start-1 md:mt-8",
  },
  {
    src: "/assets/couple-sunglasses-peace.png",
    caption: "private account energy 😎",
    rotate: 5,
    className: "md:col-start-2 md:row-start-1",
  },
  {
    src: "/assets/couple-kitchen-hug.png",
    caption: "kitchen back-hugs 👨‍🍳",
    rotate: -3,
    className: "md:col-start-3 md:row-start-1 md:mt-12",
  },
  {
    src: "/assets/couple-sunset-hike.png",
    caption: "golden hour us 🌅",
    rotate: 7,
    className: "md:col-start-1 md:row-start-2",
  },
  {
    src: "/assets/couple-movie-night.png",
    caption: "popcorn nights 🍿",
    rotate: -5,
    className: "md:col-start-2 md:row-start-2 md:mt-10",
  },
  {
    src: "/assets/couple-forehead-kiss-bed.png",
    caption: "softest distraction 😘",
    rotate: 4,
    className: "md:col-start-3 md:row-start-2",
  },
  {
    src: "/assets/couple-sleep-cuddle.png",
    caption: "zzz but make it cute 😴",
    rotate: -8,
    className: "md:col-start-2 md:row-start-3 md:-mt-4",
  },
  {
    src: "/assets/couple-laptop-bed.png",
    caption: "bed + laptop + us 💻",
    rotate: 6,
    className: "md:col-start-1 md:row-start-3 md:ml-6",
  },
  {
    src: "/assets/couple-2027-fireworks-hill.png",
    caption: "here's to 2027 🎆",
    rotate: -2,
    className: "md:col-start-3 md:row-start-3 md:mr-4",
  },
];

export function MemoryWall() {
  return (
    <section id="memories" className="paper-grain relative overflow-hidden bg-blush-100/40 dark:bg-warm-gray-800/40">
      <FloatingAsset
        src="/assets/icon-camera-heart.png"
        alt="Camera heart"
        style={{ top: "6%", right: "5%", width: "12%", rotate: 12, delay: 0.15, parallax: 50 }}
      />
      <FloatingAsset
        src="/assets/couple-forehead-kiss-blanket.png"
        alt="Blanket kiss"
        style={{ top: "40%", left: "-4%", width: "20%", rotate: -14, delay: 0.2, parallax: 45 }}
      />

      <div className="section-wrap">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs font-semibold uppercase tracking-[0.24em] text-burgundy/55 dark:text-blush-200/70"
        >
          little moments
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-3 font-handwritten text-4xl text-burgundy dark:text-blush-100 sm:text-6xl"
        >
          Big feelings. Tiny frames. ✨
        </motion.h2>
        <p className="mt-3 max-w-lg text-sm text-warm-gray-500 dark:text-blush-100/80 sm:text-base">
          Hover the polaroids. They wiggle like they&apos;re stuck on a real desk.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-8">
          {WALL.map((item, i) => (
            <Polaroid
              key={item.src}
              src={item.src}
              alt={item.caption}
              caption={item.caption}
              rotate={item.rotate}
              delay={i * 0.05}
              className={`w-full ${item.className}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
