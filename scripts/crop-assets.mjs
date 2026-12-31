import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "public", "assets");

const sheetA = path.join(
  "C:",
  "Users",
  "supatel",
  ".cursor",
  "projects",
  "c-cute-site",
  "assets",
  "57edf091-4f0d-4b16-8c42-e76a42e22e35-4c15e716-e858-4a9f-81f6-c6f4d5a0e9b1.png"
);
const sheetB = path.join(
  "C:",
  "Users",
  "supatel",
  ".cursor",
  "projects",
  "c-cute-site",
  "assets",
  "94e4ba23-5dff-4c7a-8570-0c83f905a291-afa8f6f8-531f-458c-a46c-25418d63118c.png"
);

fs.mkdirSync(outDir, { recursive: true });

async function crop(src, name, region) {
  const meta = await sharp(src).metadata();
  const left = Math.max(0, Math.round(region.x * meta.width));
  const top = Math.max(0, Math.round(region.y * meta.height));
  const width = Math.min(
    meta.width - left,
    Math.round(region.w * meta.width)
  );
  const height = Math.min(
    meta.height - top,
    Math.round(region.h * meta.height)
  );

  await sharp(src)
    .extract({ left, top, width, height })
    .png()
    .toFile(path.join(outDir, name));

  console.log(`✓ ${name} (${width}x${height})`);
}

async function copyFull(src, name) {
  await sharp(src).png().toFile(path.join(outDir, name));
  console.log(`✓ ${name} (full)`);
}

async function main() {
  if (!fs.existsSync(sheetA) || !fs.existsSync(sheetB)) {
    console.error("Source collage sheets not found.");
    process.exit(1);
  }

  await copyFull(sheetA, "background-scrapbook.png");
  await copyFull(sheetB, "background-scrapbook-alt.png");

  // Sheet A (pastel): top strip ~4 panels, mid strip ~5 panels
  await crop(sheetA, "couple-coffee-city.png", {
    x: 0.24,
    y: 0.02,
    w: 0.26,
    h: 0.28,
  });
  await crop(sheetA, "couple-new-year-fireworks.png", {
    x: 0.5,
    y: 0.02,
    w: 0.24,
    h: 0.28,
  });
  await crop(sheetA, "couple-sleep-doodle.png", {
    x: 0.0,
    y: 0.28,
    w: 0.2,
    h: 0.3,
  });
  await crop(sheetA, "couple-cuddle-doodle.png", {
    x: 0.2,
    y: 0.28,
    w: 0.2,
    h: 0.3,
  });
  await crop(sheetA, "couple-selfie-doodle.png", {
    x: 0.4,
    y: 0.28,
    w: 0.2,
    h: 0.3,
  });
  await crop(sheetA, "icon-envelope.png", {
    x: 0.28,
    y: 0.62,
    w: 0.18,
    h: 0.22,
  });
  await crop(sheetA, "sticker-2027.png", {
    x: 0.62,
    y: 0.6,
    w: 0.2,
    h: 0.28,
  });
  await crop(sheetA, "logo-pujan-sushil.png", {
    x: 0.02,
    y: 0.86,
    w: 0.28,
    h: 0.12,
  });

  // Sheet B (warm collage): stronger couple panels + movie night
  await crop(sheetB, "couple-hero-left.png", {
    x: 0.04,
    y: 0.05,
    w: 0.3,
    h: 0.32,
  });
  await crop(sheetB, "couple-cuddle-blanket.png", {
    x: 0.35,
    y: 0.05,
    w: 0.3,
    h: 0.32,
  });
  await crop(sheetB, "couple-movie-night.png", {
    x: 0.55,
    y: 0.38,
    w: 0.22,
    h: 0.3,
  });
  await crop(sheetB, "couple-kitchen.png", {
    x: 0.22,
    y: 0.38,
    w: 0.22,
    h: 0.3,
  });
  await crop(sheetB, "icon-heart.png", {
    x: 0.05,
    y: 0.82,
    w: 0.08,
    h: 0.1,
  });
  await crop(sheetB, "icon-coffee.png", {
    x: 0.12,
    y: 0.82,
    w: 0.08,
    h: 0.1,
  });
  await crop(sheetB, "icon-stars.png", {
    x: 0.7,
    y: 0.82,
    w: 0.1,
    h: 0.1,
  });

  console.log("\nAll assets cropped into public/assets/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
