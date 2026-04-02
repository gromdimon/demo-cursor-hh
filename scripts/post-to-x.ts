import { TwitterApi } from "twitter-api-v2";
import * as fs from "fs";
import * as path from "path";

const VIDEO_DIR = path.join(__dirname, "..", "video");
const METADATA_PATH = path.join(VIDEO_DIR, "public", "generated", "metadata.json");
const VIDEO_PATH = path.join(VIDEO_DIR, "out", "video.mp4");

async function main() {
  const { X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET } = process.env;
  if (!X_API_KEY || !X_API_SECRET || !X_ACCESS_TOKEN || !X_ACCESS_SECRET) {
    console.error("Missing X API credentials in environment");
    process.exit(1);
  }

  if (!fs.existsSync(METADATA_PATH)) {
    console.error("No metadata.json found. Run generate-content first.");
    process.exit(1);
  }
  if (!fs.existsSync(VIDEO_PATH)) {
    console.error("No video.mp4 found. Run render-video first.");
    process.exit(1);
  }

  const metadata = JSON.parse(fs.readFileSync(METADATA_PATH, "utf-8"));

  const client = new TwitterApi({
    appKey: X_API_KEY,
    appSecret: X_API_SECRET,
    accessToken: X_ACCESS_TOKEN,
    accessSecret: X_ACCESS_SECRET,
  });

  console.log("Uploading video to X...");
  const mediaId = await client.v1.uploadMedia(VIDEO_PATH, {
    mimeType: "video/mp4",
    target: "tweet",
  });
  console.log(`Media uploaded: ${mediaId}`);

  console.log("Posting tweet...");
  const tweet = await client.v2.tweet({
    text: metadata.caption,
    media: { media_ids: [mediaId] },
  });

  console.log(`Tweet posted! ID: ${tweet.data.id}`);
  console.log(`URL: https://x.com/gromdimon/status/${tweet.data.id}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
