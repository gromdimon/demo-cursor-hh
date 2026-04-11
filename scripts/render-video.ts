/*
 * render-video.ts - render the Remotion composition to mp4
 *
 * Reads video/public/generated/metadata.json (produced by
 * generate-content.ts), assembles render props, and shells out
 * to `npx remotion render`. Output goes to video/out/.
 *
 * Set MUSIC=0 to disable background music, OUTPUT_NAME to
 * override the output filename.
 */

import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";

const VIDEO_DIR = path.join(__dirname, "..", "video");
const METADATA_PATH = path.join(VIDEO_DIR, "public", "generated", "metadata.json");
function toSafeFilename(raw: string) {
  return raw.replace(/[^a-z0-9-_]+/gi, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

async function main() {
  if (!fs.existsSync(METADATA_PATH)) {
    console.error("No metadata.json found. Run generate-content first.");
    process.exit(1);
  }

  const metadata = JSON.parse(fs.readFileSync(METADATA_PATH, "utf-8"));
  console.log("Rendering video with props:", metadata);

  fs.mkdirSync(path.join(VIDEO_DIR, "out"), { recursive: true });

  const props = {
    concept: metadata.concept ?? "port",
    headline: metadata.headline,
    videoCaption: metadata.videoCaption ?? metadata.caption ?? "",
    tweetCaption: metadata.tweetCaption ?? metadata.caption ?? "",
    imagePath: metadata.imagePath,
    musicPath: process.env.MUSIC_PATH || "audio/port.mp3",
    musicVolume: process.env.MUSIC_VOLUME ? Number(process.env.MUSIC_VOLUME) : 0.18,
  };

  // Default: music on (stage-friendly). Set MUSIC=0 to disable.
  const musicFlag = (process.env.MUSIC ?? "").trim();
  const hasMusicFile = fs.existsSync(path.join(VIDEO_DIR, "public", props.musicPath));
  const musicEnabled =
    musicFlag === "0" ? false : musicFlag === "1" ? true : hasMusicFile;
  props.musicEnabled = musicEnabled;

  const outputName =
    process.env.OUTPUT_NAME ||
    (props.concept ? `video-${props.concept}` : "video");
  const OUTPUT_PATH = path.join(VIDEO_DIR, "out", `${toSafeFilename(outputName)}.mp4`);

  const propsPath = path.join(VIDEO_DIR, "out", "render-props.json");
  fs.writeFileSync(propsPath, JSON.stringify(props, null, 2));

  const cmd = `npx remotion render DemoVideo --output="${OUTPUT_PATH}" --props="${propsPath}"`;
  console.log(`Running: ${cmd}`);

  execSync(cmd, {
    cwd: VIDEO_DIR,
    stdio: "inherit",
  });

  console.log(`Video rendered to: ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
