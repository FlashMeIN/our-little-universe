"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { WISHLIST, YEAR } from "@/lib/constants";
import { FloatingAsset } from "@/components/ui/FloatingAsset";
import { Check } from "lucide-react";

const NOTES = [
  { src: "/assets/note-2027-goals.png", rotate: -8, className: "left-[2%] top-8 w-[42%] sm:w-[28%]" },
  { src: "/assets/note-highlights-2026.png", rotate: 6, className: "right-[4%] top-4 w-[40%] sm:w-[26%]" },
  { src: "/assets/note-cheers-more-us.png", rotate: -4, className: "left-[28%] top-[38%] w-[38%] sm:left-[36%] sm:w-[22%]" },
  { src: "/assets/note-goals-married.png", rotate: 9, className: "right-[8%] top-[42%] w-[40%] sm:w-[24%]" },
  { src: "/assets/note-2027-goals-hearts.png", rotate: -6, className: "left-[8%] bottom-4 w-[36%] sm:w-[22%]" },
];

export function WishlistScatter() {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <section id="wishlist" className="paper-grain relative overflow-hidden bg-lavender-50/60 dark:bg-warm-gray-800/35">
      <FloatingAsset
        src="/assets/sticker-i-heart-sp.png"
        alt="I heart SP"
        style={{ top: "8%", right: "2%", width: "14%", rotate: 10, delay: 0.1, parallax: 35 }}
      />

      <div className="section-wrap">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-burgundy/55 dark:text-blush-200/70">
          wishlist
        </p>
        <h2 className="mt-3 font-handwritten text-4xl text-burgundy dark:text-blush-100 sm:text-6xl">
          Things we must do in {YEAR} 📝
        </h2>
        <p className="mt-3 max-w-md text-sm text-warm-gray-500 dark:text-blush-100/80">
          Sticky notes on the desk. Checklists in the heart. Tap to claim them.
        </p>

        {/* Scattered sticky notes desk */}
        <div className="relative mt-10 h-[520px] w-full sm:h-[560px]">
          {NOTES.map((note, i) => (
            <motion.div
              key={note.src}
              className={`absolute ${note.className}`}
              style={{ rotate: note.rotate, zIndex: 10 + i }}
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={{ scale: 1.06, rotate: 0, zIndex: 40 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <div className="relative aspect-square w-full drop-shadow-xl">
                <Image src={note.src} alt="" fill className="object-contain" sizes="240px" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="relative z-20 -mt-8 grid gap-3 sm:grid-cols-2">
          {WISHLIST.map((item, i) => {
            const done = checked.has(i);
            return (
              <motion.button
                key={item.text}
                onClick={() => toggle(i)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left shadow-md backdrop-blur-sm transition ${
                  done
                    ? "border-burgundy/40 bg-cream-50/95 shadow-blush-200 dark:border-blush-300/40 dark:bg-warm-gray-800"
                    : "border-blush-200/70 bg-cream-50/95 dark:border-burgundy/35 dark:bg-warm-gray-800/95"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                    done
                      ? "border-burgundy bg-burgundy text-cream-50 dark:border-blush-200 dark:bg-blush-300 dark:text-warm-gray-900"
                      : "border-blush-300 dark:border-blush-200/40"
                  }`}
                >
                  <Check size={14} className={done ? "opacity-100" : "opacity-0"} />
                </span>
                <span className="text-sm leading-relaxed text-warm-gray-600 dark:text-blush-100/85">
                  <span className="mr-1">{item.emoji}</span>
                  {item.text}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
