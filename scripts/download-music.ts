/*
 * download-music.ts - fetch background music for the video render
 *
 * Downloads a royalty-free track from Pixabay and writes a
 * SOURCE.json sidecar with license and provenance info.
 *
 * The current track was picked at random from Pixabay's library.
 * Any Pixabay-licensed track works -- just swap the TRACK constant.
 * Browse: https://pixabay.com/music/
 */

import * as fs from "fs";
import * as path from "path";

const VIDEO_DIR = path.join(__dirname, "..", "video");
const OUTPUT_DIR = path.join(VIDEO_DIR, "public", "audio");

const TRACK = {
  title: "Centyś - Music C3 (loop)",
  author: "Gramuzik",
  sourcePage: "https://pixabay.com/music/introoutro-centy%c5%9b-music-c3-loop-4668/",
  downloadUrl:
    "https://cdn.pixabay.com/download/audio/2021/05/25/audio_05831757b5.mp3?filename=gramuzik-centys-music-c3-loop-4668.mp3",
  license: "Pixabay Content License (no attribution required)",
  licenseSummary: "https://pixabay.com/service/license-summary/",
} as const;

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const mp3Path = path.join(OUTPUT_DIR, "port.mp3");
  const sourcePath = path.join(OUTPUT_DIR, "port.SOURCE.json");

  if (!fs.existsSync(mp3Path)) {
    console.log("Downloading background music...");
    const res = await fetch(TRACK.downloadUrl);
    if (!res.ok) throw new Error(`Failed to download music: ${res.status} ${res.statusText}`);
    const bytes = new Uint8Array(await res.arrayBuffer());
    fs.writeFileSync(mp3Path, bytes);
    console.log(`Saved: ${mp3Path}`);
  } else {
    console.log(`Music already exists: ${mp3Path}`);
  }

  const source = {
    ...TRACK,
    downloadedAt: new Date().toISOString().slice(0, 10),
  };
  fs.writeFileSync(sourcePath, JSON.stringify(source, null, 2));
  console.log(`Saved: ${sourcePath}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});

