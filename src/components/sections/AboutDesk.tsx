"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ABOUT_US } from "@/lib/constants";
import { FloatingAsset } from "@/components/ui/FloatingAsset";

export function AboutDesk() {
  return (
    <section id="about" className="paper-grain relative overflow-hidden">
      <div className="section-wrap">
        <FloatingAsset
          src="/assets/couple-plaid-cuddle.png"
          alt="Plaid cuddle"
          style={{ top: "8%", right: "-2%", width: "24%", rotate: 8, delay: 0.1, parallax: 40 }}
        />
        <FloatingAsset
          src="/assets/doodle-road-trip.png"
          alt="Road trip doodle"
          style={{ bottom: "12%", left: "-1%", width: "18%", rotate: -12, delay: 0.2, parallax: 30 }}
        />

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-semibold uppercase tracking-[0.24em] text-burgundy/55 dark:text-blush-200/70"
        >
          a little about us
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-3 max-w-xl font-handwritten text-4xl text-burgundy dark:text-blush-100 sm:text-6xl"
        >
          Somewhere between food talks & soft chaos… 🥺
        </motion.h2>

        <div className="relative mt-12 grid gap-6 md:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: -24, rotate: -4 }}
            whileInView={{ opacity: 1, x: 0, rotate: -2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="polaroid relative z-10 mx-auto w-full max-w-md"
          >
            <span className="tape left-10 top-0 rotate-[-7deg]" />
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/assets/couple-hug-doodle.png"
                alt="Hug doodle"
                fill
                className="object-cover"
                sizes="420px"
              />
            </div>
            <p className="mt-3 font-handwritten text-2xl text-burgundy dark:text-blush-100">
              favourite person unlocked 💕
            </p>
          </motion.div>

          <div className="relative z-10 space-y-4">
            {ABOUT_US.map((item, i) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, x: 30, rotate: i % 2 === 0 ? 2 : -2 }}
                whileInView={{ opacity: 1, x: 0, rotate: i % 2 === 0 ? 1.5 : -1.5 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                whileHover={{ scale: 1.02, rotate: 0 }}
                className="scrap-surface rounded-2xl p-4 shadow-md shadow-blush-100/50 backdrop-blur-sm dark:shadow-black/30"
              >
                <p className="text-sm leading-relaxed text-warm-gray-600 dark:text-blush-100/85">
                  <span className="mr-2 text-lg">{item.emoji}</span>
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
