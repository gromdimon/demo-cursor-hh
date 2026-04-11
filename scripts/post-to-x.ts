/*
 * post-to-x.ts - upload the rendered video to X (Twitter)
 *
 * Reads the generated metadata for the tweet caption, uploads the
 * rendered mp4, and posts it. Requires Twitter API v2 credentials
 * in the environment (see .env.example).
 */

import { TwitterApi } from "twitter-api-v2";
import * as fs from "fs";
import * as path from "path";

const VIDEO_DIR = path.join(__dirname, "..", "video");
const METADATA_PATH = path.join(VIDEO_DIR, "public", "generated", "metadata.json");
const VIDEO_PATH = path.join(VIDEO_DIR, "out", "video.mp4");

async function main() {
  const {
    TWITTER_API_KEY,
    TWITTER_API_SECRET_KEY,
    TWITTER_ACCESS_TOKEN,
    TWITTER_ACCESS_TOKEN_SECRET,
  } = process.env;
  if (!TWITTER_API_KEY || !TWITTER_API_SECRET_KEY || !TWITTER_ACCESS_TOKEN || !TWITTER_ACCESS_TOKEN_SECRET) {
    console.error("Missing Twitter API credentials in environment");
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
    appKey: TWITTER_API_KEY,
    appSecret: TWITTER_API_SECRET_KEY,
    accessToken: TWITTER_ACCESS_TOKEN,
    accessSecret: TWITTER_ACCESS_TOKEN_SECRET,
  });

  console.log("Uploading video to X...");
  const mediaId = await client.v1.uploadMedia(VIDEO_PATH, {
    mimeType: "video/mp4",
    target: "tweet",
  });
  console.log(`Media uploaded: ${mediaId}`);

  console.log("Posting tweet...");
  const tweet = await client.v2.tweet({
    text: metadata.tweetCaption ?? metadata.caption,
    media: { media_ids: [mediaId] },
  });

  console.log(`Tweet posted! ID: ${tweet.data.id}`);
  console.log(`URL: https://x.com/gromdimon/status/${tweet.data.id}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
