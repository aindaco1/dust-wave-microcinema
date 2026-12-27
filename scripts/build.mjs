import { build } from "esbuild";
import sharp from "sharp";
import { createPreview } from "@dustwave/site-shell/preview-assets";
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { basename } from "node:path";
await rm("dist", { recursive: true, force: true });
await mkdir("dist/public", { recursive: true });
await cp("public", "dist/public", {
  recursive: true,
  filter: (source) => !basename(source).startsWith("."),
});
await Promise.all([
  createPreview(sharp, "public/assets/room.jpg", "#fbfbf8").then((bytes) =>
    writeFile("dist/public/assets/room-card.jpg", bytes),
  ),
  ...["share-icons.svg", "share-bar.css"].map((file) =>
    cp(
      "shared/dust-wave-platform/packages/site-shell/src/" + file,
      "dist/public/assets/" + file,
    ),
  ),
  sharp("public/assets/room.jpg")
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile("dist/public/assets/room.webp"),
  sharp("public/assets/parking.png")
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 85 })
    .toFile("dist/public/assets/parking.webp"),
]);
await Promise.all([
  rm("dist/public/assets/room.jpg"),
  rm("dist/public/assets/parking.png"),
]);
await build({
  entryPoints: [
    "src/admin.js",
    "src/public.js",
    "src/share.js",
    "src/verification.js",
  ],
  bundle: true,
  outdir: "dist/public/assets",
  format: "esm",
  target: "es2022",
  minify: true,
});
await build({
  entryPoints: ["src/worker.js"],
  bundle: true,
  outfile: "dist/worker.js",
  format: "esm",
  platform: "browser",
  target: "es2022",
  minify: false,
});
