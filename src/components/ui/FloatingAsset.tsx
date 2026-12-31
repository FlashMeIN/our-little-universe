"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

type FloatStyle = {
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  width: string;
  rotate?: number;
  zIndex?: number;
  delay?: number;
  parallax?: number;
  className?: string;
};

interface FloatingAssetProps {
  src: string;
  alt: string;
  style: FloatStyle;
  priority?: boolean;
}

export function FloatingAsset({ src, alt, style, priority }: FloatingAssetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [style.parallax ? -style.parallax : -18, style.parallax ? style.parallax : 18]
  );

  const baseRotate = style.rotate ?? 0;

  return (
    <motion.div
      ref={ref}
      className={`pointer-events-none absolute hidden sm:block ${style.className ?? ""}`}
      style={{
        top: style.top,
        left: style.left,
        right: style.right,
        bottom: style.bottom,
        width: style.width,
        zIndex: style.zIndex ?? 10,
        y,
      }}
      initial={{ opacity: 0, scale: 0.86, rotate: baseRotate - 8 }}
      whileInView={{ opacity: 1, scale: 1, rotate: baseRotate }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay: style.delay ?? 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: 4.5 + (style.delay ?? 0),
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative aspect-square w-full drop-shadow-[0_10px_24px_rgba(159,64,86,0.18)]"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          className="object-contain"
          sizes="(max-width: 768px) 45vw, 280px"
        />
      </motion.div>
    </motion.div>
  );
}
