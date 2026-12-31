"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { HER_NAME, LOVE_NOTE } from "@/lib/constants";
import { FloatingAsset } from "@/components/ui/FloatingAsset";

export function LoveLetter() {
  const [opened, setOpened] = useState(false);

  return (
    <section id="note" className="paper-grain relative z-20 overflow-hidden">
      <FloatingAsset
        src="/assets/note-thank-you.png"
        alt="Thank you note"
        style={{ top: "6%", left: "2%", width: "20%", rotate: -10, delay: 0.1, parallax: 30 }}
      />
      <FloatingAsset
        src="/assets/sticker-to-pujan.png"
        alt={`To ${HER_NAME}`}
        style={{ top: "12%", right: "4%", width: "16%", rotate: 8, delay: 0.15, parallax: 25 }}
      />

      <div className="section-wrap">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.24em] text-burgundy/60 dark:text-blush-200/70">
          love note
        </p>
        <h2 className="mt-3 text-center font-handwritten text-4xl text-burgundy dark:text-blush-100 sm:text-6xl">
          A little something from your babyyy 💌
        </h2>

        <div className="relative z-30 mx-auto mt-12 flex min-h-[420px] max-w-xl flex-col items-center justify-center">
          {!opened && (
            <motion.button
              type="button"
              onClick={() => setOpened(true)}
              className="relative z-40 h-64 w-72 cursor-pointer touch-manipulation sm:h-80 sm:w-96"
              aria-label="Open message for Pujan"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <motion.div
                className="absolute inset-0"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/assets/envelope-message-pujan.png"
                  alt="A little message for Pujan"
                  fill
                  className="pointer-events-none object-contain drop-shadow-2xl"
                  sizes="384px"
                  priority
                />
              </motion.div>
              <span className="absolute -bottom-10 left-0 right-0 text-center text-sm text-burgundy/60 dark:text-blush-200/70">
                tap to open 💕
              </span>
            </motion.button>
          )}

          <AnimatePresence>
            {opened && (
              <motion.div
                key="letter"
                initial={{ opacity: 0, y: 40, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ type: "spring", stiffness: 140, damping: 18 }}
                className="relative z-40 w-full rounded-[1.5rem] border border-blush-200 bg-cream-50 p-6 shadow-2xl shadow-blush-200/50 dark:border-burgundy/40 dark:bg-warm-gray-800 dark:shadow-black/40 sm:p-10"
              >
                <span className="tape left-1/2 top-0 -translate-x-1/2 rotate-[-3deg]" />

                {/* Fancy I love you banner */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.15, duration: 0.55 }}
                  className="mb-6 rounded-3xl bg-gradient-to-br from-blush-100 via-cream-50 to-lavender-100 px-4 py-6 text-center dark:from-burgundy/40 dark:via-warm-gray-800 dark:to-warm-gray-700"
                >
                  <motion.p
                    className="font-handwritten text-4xl leading-tight text-burgundy dark:text-blush-100 sm:text-5xl"
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  >
                    I love you, {HER_NAME} 💕
                  </motion.p>
                  <p className="mt-2 text-lg">
                    ✨💖🥺💋🧸💞✨
                  </p>
                  <p className="mt-3 font-handwritten text-xl text-burgundy/80 dark:text-blush-200">
                    more than coffee, cuddles & stolen kisses 😘
                  </p>
                </motion.div>

                <p className="font-handwritten text-3xl text-burgundy dark:text-blush-100">
                  {LOVE_NOTE.greeting}
                </p>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-warm-gray-600 dark:text-blush-100/85 sm:text-base">
                  {LOVE_NOTE.paragraphs.map((p) => (
                    <p key={p.slice(0, 28)}>{p}</p>
                  ))}
                </div>
                <div className="mt-8">
                  <p className="text-sm text-burgundy/70 dark:text-blush-200/80">
                    {LOVE_NOTE.signoff}
                  </p>
                  <p className="font-handwritten text-3xl text-burgundy dark:text-blush-100">
                    {LOVE_NOTE.signature}
                  </p>
                </div>
                <div className="relative mx-auto mt-6 h-20 w-28">
                  <Image
                    src="/assets/sticker-jar-of-hearts.png"
                    alt=""
                    fill
                    className="object-contain"
                    sizes="112px"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="mt-4 w-full text-center text-xs text-burgundy/50 dark:text-blush-200/60"
                >
                  tuck the letter back 💌
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
