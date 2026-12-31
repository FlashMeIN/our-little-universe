"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { INSIDE_JOKES } from "@/lib/constants";
import { FloatingAsset } from "@/components/ui/FloatingAsset";

const ROTATIONS = [-4, 3, -2, 5, -6, 2, 4];

export function NonsenseMuseum() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="jokes" className="paper-grain relative overflow-hidden">
      <FloatingAsset
        src="/assets/couple-sunglasses-selfie.png"
        alt="Sunglasses selfie"
        style={{ top: "8%", left: "-3%", width: "20%", rotate: -9, delay: 0.1, parallax: 35 }}
      />
      <FloatingAsset
        src="/assets/couple-blanket-cuddle.png"
        alt="Blanket cuddle"
        style={{ bottom: "6%", right: "-2%", width: "22%", rotate: 7, delay: 0.2, parallax: 40 }}
      />

      <div className="section-wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-burgundy/55 dark:text-blush-200/70">
              inside jokes
            </p>
            <h2 className="mt-3 font-handwritten text-4xl text-burgundy dark:text-blush-100 sm:text-6xl">
              A museum of our nonsense 🤭
            </h2>
          </div>
          <div className="flex gap-3">
            <div className="relative h-14 w-14 animate-float">
              <Image src="/assets/icon-coffee.png" alt="" fill className="object-contain" sizes="56px" />
            </div>
            <div className="relative h-14 w-14 animate-float-delayed">
              <Image src="/assets/icon-camera-heart.png" alt="" fill className="object-contain" sizes="56px" />
            </div>
          </div>
        </div>

        {/* Mobile: stacked. Desktop: scattered desk */}
        <div className="mt-10 grid gap-4 sm:hidden">
          {INSIDE_JOKES.map((joke, i) => (
            <motion.button
              key={joke.text}
              onClick={() => setOpen(open === i ? null : i)}
              whileTap={{ scale: 0.98 }}
              className="scrap-surface rounded-2xl p-4 text-left shadow-md"
              style={{ rotate: ROTATIONS[i] * 0.4 }}
            >
              <span className="text-2xl">{joke.emoji}</span>
              <p className="mt-2 font-handwritten text-xl text-burgundy dark:text-blush-100">
                {open === i ? joke.text : "tap me ✨"}
              </p>
            </motion.button>
          ))}
        </div>

        <div className="relative mt-14 hidden min-h-[460px] sm:block">
          {INSIDE_JOKES.map((joke, i) => {
            const isOpen = open === i;
            const col = i % 3;
            const row = Math.floor(i / 3);
            return (
              <motion.button
                key={joke.text}
                onClick={() => setOpen(isOpen ? null : i)}
                className="scrap-surface absolute w-[30%] rounded-2xl p-4 text-left shadow-lg shadow-blush-100/40 backdrop-blur-sm dark:shadow-black/30"
                style={{
                  left: `${col * 34 + (row % 2 === 0 ? 0 : 4)}%`,
                  top: `${row * 36 + (col % 2) * 5}%`,
                  rotate: ROTATIONS[i],
                  zIndex: isOpen ? 30 : 10 + i,
                }}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 40 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
              >
                <span className="text-2xl">{joke.emoji}</span>
                <p className="mt-2 font-handwritten text-xl text-burgundy dark:text-blush-100">
                  {isOpen ? joke.text : "tap me ✨"}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
