import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";

const VIDEO_DIR = path.join(__dirname, "..", "video");
const METADATA_PATH = path.join(VIDEO_DIR, "public", "generated", "metadata.json");
const OUTPUT_PATH = path.join(VIDEO_DIR, "out", "video.mp4");

async function main() {
  if (!fs.existsSync(METADATA_PATH)) {
    console.error("No metadata.json found. Run generate-content first.");
    process.exit(1);
  }

  const metadata = JSON.parse(fs.readFileSync(METADATA_PATH, "utf-8"));
  console.log("Rendering video with props:", metadata);

  fs.mkdirSync(path.join(VIDEO_DIR, "out"), { recursive: true });

  const props = JSON.stringify({
    headline: metadata.headline,
    caption: metadata.caption,
    imagePath: metadata.imagePath,
  });

  const cmd = `npx remotion render DemoVideo --output="${OUTPUT_PATH}" --props='${props}'`;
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
