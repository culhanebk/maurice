#!/usr/bin/env node

/**
 * FC Shorts Video Pipeline
 *
 * Generates MP4 videos from HTML short templates using Playwright screen recording.
 *
 * Usage:
 *   node generate-video.mjs v1              # Generate video for v1.html
 *   node generate-video.mjs v1 v3           # Generate videos for v1 and v3
 *   node generate-video.mjs --all           # Generate videos for all templates
 *   node generate-video.mjs v2 --duration 8 # Custom duration in seconds
 *   node generate-video.mjs v1 --fps 60     # Custom frame rate
 */

import { chromium } from "playwright";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { execSync } from "child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.join(__dirname, "templates");
const OUTPUT_DIR = path.join(__dirname, "output");

// Canvas dimensions matching the HTML templates
const CANVAS_WIDTH = 1080;
const CANVAS_HEIGHT = 1920;

// Default animation durations per template (seconds until last entrance animation ends)
// Add buffer for infinite animations (shimmer, orb pulse, grid drift)
const TEMPLATE_DURATIONS = {
  v1: 3.0,
  v2: 2.0,
  v3: 3.0,
  v4: 2.4,
};
const ANIMATION_BUFFER = 4; // Extra seconds to capture looping animations after entrance completes

function parseArgs() {
  const args = process.argv.slice(2);
  const config = {
    templates: [],
    duration: null, // null = auto-detect from template
    fps: 30,
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--all") {
      config.templates = Object.keys(TEMPLATE_DURATIONS);
    } else if (args[i] === "--duration" && args[i + 1]) {
      config.duration = parseFloat(args[++i]);
    } else if (args[i] === "--fps" && args[i + 1]) {
      config.fps = parseInt(args[++i], 10);
    } else if (args[i].startsWith("v")) {
      config.templates.push(args[i]);
    }
  }

  if (config.templates.length === 0) {
    console.error(
      "Usage: node generate-video.mjs <template> [--all] [--duration <s>] [--fps <n>]"
    );
    console.error("  e.g. node generate-video.mjs v1");
    console.error("       node generate-video.mjs --all");
    process.exit(1);
  }

  return config;
}

function checkFfmpeg() {
  try {
    execSync("ffmpeg -version", { stdio: "ignore" });
  } catch {
    console.error("Error: ffmpeg is not installed or not in PATH.");
    console.error("Install it with: brew install ffmpeg");
    process.exit(1);
  }
}

async function generateVideo(templateName, config) {
  // Prefer the generated HTML (from create_short) over the base template
  const generatedFile = path.join(TEMPLATES_DIR, "generated", `${templateName}-generated.html`);
  const baseFile = path.join(TEMPLATES_DIR, `${templateName}.html`);
  const htmlFile = fs.existsSync(generatedFile) ? generatedFile : baseFile;
  if (!fs.existsSync(htmlFile)) {
    console.error(`Template not found: ${baseFile}`);
    return;
  }

  const baseDuration =
    TEMPLATE_DURATIONS[templateName] ?? 3.0;
  const totalDuration =
    config.duration ?? baseDuration + ANIMATION_BUFFER;
  const framesDir = path.join(OUTPUT_DIR, `${templateName}-frames`);
  const outputFile = path.join(OUTPUT_DIR, `${templateName}.mp4`);

  fs.mkdirSync(framesDir, { recursive: true });

  console.log(`\n▸ ${path.relative(__dirname, htmlFile)} → ${templateName}.mp4`);
  console.log(
    `  Canvas: ${CANVAS_WIDTH}×${CANVAS_HEIGHT} | Duration: ${totalDuration}s | FPS: ${config.fps}`
  );

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: CANVAS_WIDTH, height: CANVAS_HEIGHT },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  // Load the template — use file:// protocol
  const fileUrl = `file://${htmlFile}`;
  await page.goto(fileUrl, { waitUntil: "networkidle" });

  // Override the canvas scaling so it renders at full 1080×1920 without the preview transform
  await page.evaluate(() => {
    const canvas = document.querySelector(".canvas");
    if (canvas) {
      canvas.style.position = "absolute";
      canvas.style.top = "0";
      canvas.style.left = "0";
      canvas.style.transform = "none";
      canvas.style.width = "1080px";
      canvas.style.height = "1920px";
    }
    document.body.style.width = "1080px";
    document.body.style.height = "1920px";
    document.body.style.overflow = "hidden";
  });

  // Pause ALL CSS animations immediately so we can seek them manually.
  // This uses the Web Animations API which controls CSS animations directly
  // on the compositor — unlike JS clock faking which doesn't affect CSS.
  await page.evaluate(() => {
    document.getAnimations().forEach((anim) => anim.pause());
  });

  const totalFrames = Math.ceil(totalDuration * config.fps);
  const frameInterval = 1000 / config.fps; // ms per frame

  console.log(`  Capturing ${totalFrames} frames...`);

  for (let i = 0; i < totalFrames; i++) {
    const timeMs = i * frameInterval;

    // Seek every animation to the exact timestamp for this frame
    await page.evaluate((t) => {
      document.getAnimations().forEach((anim) => {
        anim.currentTime = t;
      });
    }, timeMs);

    // For templates with JS animations (e.g. v3 counter), also fire
    // any pending timers/rAF up to this point
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(r)));

    const framePath = path.join(
      framesDir,
      `frame-${String(i).padStart(5, "0")}.png`
    );
    await page.screenshot({ path: framePath, type: "png" });

    if (i % config.fps === 0) {
      const sec = Math.floor(i / config.fps);
      process.stdout.write(`  ${sec}s / ${totalDuration}s\r`);
    }
  }

  console.log(`  Captured ${totalFrames} frames.        `);

  await browser.close();

  // Encode frames to MP4 with ffmpeg
  console.log(`  Encoding MP4...`);
  const ffmpegCmd = [
    "ffmpeg",
    "-y",
    "-framerate",
    config.fps,
    "-i",
    path.join(framesDir, "frame-%05d.png"),
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-crf",
    "18",
    "-preset",
    "slow",
    "-movflags",
    "+faststart",
    outputFile,
  ].join(" ");

  execSync(ffmpegCmd, { stdio: "inherit" });

  // Clean up frames
  fs.rmSync(framesDir, { recursive: true });

  const stats = fs.statSync(outputFile);
  const sizeMb = (stats.size / (1024 * 1024)).toFixed(1);
  console.log(`  ✓ ${outputFile} (${sizeMb} MB)`);
}

async function main() {
  const config = parseArgs();
  checkFfmpeg();
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log("FC Shorts Video Pipeline");
  console.log("========================");

  for (const template of config.templates) {
    await generateVideo(template, config);
  }

  console.log("\nDone.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
