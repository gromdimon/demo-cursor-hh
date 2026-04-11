/*
 * generate-content.ts - create text and image assets via Gemini
 *
 * This is the core content generation script. It calls Gemini twice:
 * once for copywriting (headline, tweet caption, video caption) and
 * once for a swiss-design style image.
 *
 * The prompts below are the main creative levers. They were written
 * and tuned by hand -- tone, constraints, visual style, and concept
 * metaphors are all intentional. Change them to shift the output.
 *
 * Outputs land in video/public/generated/ as metadata.json + image.
 * Set CONCEPT=port|terminal to pick the visual concept, or leave it
 * unset to default to "port".
 *
 * Requires GEMINI_API_KEY in the environment.
 */

import { GoogleGenerativeAI } from "@google/generative-ai";
import * as fs from "fs";
import * as path from "path";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY in environment");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const OUTPUT_DIR = path.join(__dirname, "..", "video", "public", "generated");

type Concept = "port" | "terminal";

function pickConceptFromEnv(): Concept | null {
  const raw = (process.env.CONCEPT ?? "").trim().toLowerCase();
  if (!raw) return null;
  if (raw === "port" || raw === "terminal") return raw;
  console.warn(`Unknown CONCEPT="${process.env.CONCEPT}". Falling back to random.`);
  return null;
}

async function generateText(
  concept: Concept
): Promise<{ headline: string; tweetCaption: string; videoCaption: string }> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `you are creating a social media post for x (twitter) about a cursor meetup in hamburg, germany. the topic is the distribution gap - why building products got easy but finding users got harder. ai agents can automate content-driven distribution.

generate:
1. a short headline (max 8 words) for a video overlay. lowercase, no emojis, no dashes.
2. a caption for the x post (max 280 chars). concise, lowercase, no emojis. include 3-4 relevant hashtags.
3. a short on-video caption (max 12 words). lowercase, no emojis. no hashtags.

the tone should be direct, confident, slightly provocative. think developer writing for developers.

respond in JSON format exactly like this:
{"headline": "your headline here", "tweetCaption": "your caption here", "videoCaption": "your on-video caption here"}

the visual concept for the post is "${concept}".
if concept is "port": use port of hamburg / containers / routing / congestion metaphors.
if concept is "terminal": use terminal to feed / pipeline automation / assembly line metaphors.`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Failed to parse Gemini response as JSON");

  return JSON.parse(jsonMatch[0]);
}

async function generateImage(headline: string, concept: Concept): Promise<string> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-image" });

  const conceptPrompt =
    concept === "port"
      ? `minimal top-down container yard abstraction. clean rectangles as containers aligned to a swiss grid. one simple crane silhouette. one red routing line passing through a congestion point. no real-world detail, no photo realism.`
      : `minimal terminal-to-feed abstraction. a single terminal window frame (just rectangles and lines), a blinking cursor shape, and a few solid blocks flowing into a feed-card layout grid. no real-world detail, no photo realism.`;

  const prompt = `generate a 1080x1080 image for a social media post about: "${headline}".

style: swiss design / international typographic style. pure black background. geometric shapes - circles, lines, grids. use only black, white, and red (#ff0000). high contrast. clean, minimal, structured. no text in the image. no gradients. no glow effects. think josef muller-brockmann meets tech.`;

  const promptWithConcept = `${prompt}

concept: ${concept}
composition: ${conceptPrompt}`;

  const result = await model.generateContent(promptWithConcept);
  const response = result.response;

  for (const part of response.candidates?.[0]?.content?.parts ?? []) {
    if (part.inlineData) {
      const imageBuffer = Buffer.from(part.inlineData.data, "base64");
      const imageFilename = `ai-image-${concept}.png`;
      const imagePath = path.join(OUTPUT_DIR, imageFilename);
      fs.writeFileSync(imagePath, imageBuffer);
      console.log(`Image saved to: ${imagePath}`);
      return imagePath;
    }
  }

  throw new Error("No image generated in Gemini response");
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const concept: Concept = pickConceptFromEnv() ?? "port";

  console.log("Generating text content...");
  const { headline, tweetCaption, videoCaption } = await generateText(concept);
  console.log(`Headline: ${headline}`);
  console.log(`Tweet caption: ${tweetCaption}`);
  console.log(`Video caption: ${videoCaption}`);
  console.log(`Concept: ${concept}`);

  console.log("Generating image...");
  const imagePath = await generateImage(headline, concept);

  const metadata = {
    concept,
    headline,
    tweetCaption,
    videoCaption,
    imagePath: `generated/ai-image-${concept}.png`,
    generatedAt: new Date().toISOString(),
  };

  const metadataPath = path.join(OUTPUT_DIR, "metadata.json");
  fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));
  console.log(`Metadata saved to: ${metadataPath}`);
  console.log("Content generation complete!");
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
