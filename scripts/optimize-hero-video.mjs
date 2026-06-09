import { spawnSync } from "node:child_process";
import { mkdirSync, existsSync, unlinkSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(
  root,
  "src",
  "assets",
  "Showreel for School Promotional Videos - Bright Production House (1080p) (online-video-cutter.com).mp4",
);
const outDir = path.join(root, "public", "videos");
const output = path.join(outDir, "hero-showreel.mp4");

if (!existsSync(source)) {
  console.error("Source video not found:", source);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });

if (existsSync(output)) {
  unlinkSync(output);
}

const args = [
  "-y",
  "-i",
  source,
  "-an",
  "-vf",
  "scale=1280:-2",
  "-c:v",
  "libx264",
  "-crf",
  "28",
  "-preset",
  "medium",
  "-movflags",
  "+faststart",
  "-pix_fmt",
  "yuv420p",
  output,
];

console.log("Optimizing hero video...");
const result = spawnSync(ffmpegPath, args, { stdio: "inherit" });

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

console.log("Saved:", output);
