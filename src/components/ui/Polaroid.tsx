"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PolaroidProps {
  src: string;
  alt: string;
  caption?: string;
  rotate?: number;
  className?: string;
  delay?: number;
  onClick?: () => void;
}

export function Polaroid({
  src,
  alt,
  caption,
  rotate = -3,
  className = "",
  delay = 0,
  onClick,
}: PolaroidProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      className={`polaroid group text-left ${className}`}
      style={{ rotate }}
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={{ y: -10, rotate: rotate + 2, scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="tape -top-2 left-1/2 -translate-x-1/2 rotate-[-4deg]" />
      <span className="relative block aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-blush-50">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 240px"
        />
      </span>
      {caption && (
        <span className="mt-3 block px-1 font-handwritten text-lg leading-tight text-burgundy dark:text-blush-100">
          {caption}
        </span>
      )}
    </motion.button>
  );
}
