"use client";

import { motion } from "framer-motion";
import { Heart, Star } from "lucide-react";

export function FloatingHearts({ count = 14 }: { count?: number }) {
  const hearts = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 13 + 4) % 96}%`,
    delay: i * 0.55,
    size: 10 + (i % 4) * 5,
    duration: 9 + (i % 5) * 2,
    opacity: 0.12 + (i % 3) * 0.08,
    travel: -(760 + (i % 4) * 90),
  }));

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-blush-400"
          style={{ left: h.left, bottom: "-4%" }}
          animate={{
            y: [0, h.travel],
            x: [0, (h.id % 2 === 0 ? 1 : -1) * 24],
            rotate: [0, 360],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: "linear",
          }}
        >
          {h.id % 3 === 0 ? (
            <Star size={h.size} fill="currentColor" style={{ opacity: h.opacity }} />
          ) : (
            <Heart size={h.size} fill="currentColor" style={{ opacity: h.opacity }} />
          )}
        </motion.div>
      ))}
    </div>
  );
}
