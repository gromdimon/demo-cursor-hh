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

async function generateText(): Promise<{ headline: string; caption: string }> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `You are creating a social media post for X (Twitter) about a Cursor meetup in Hamburg, Germany. The post is about AI agents, vibe coding, and developer adoption.

Generate:
1. A short, punchy headline (max 8 words) for a video overlay
2. A caption for the X post (max 280 chars, include relevant hashtags)

The tone should be energetic, tech-forward, and slightly provocative.

Respond in JSON format exactly like this:
{"headline": "your headline here", "caption": "your caption here"}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Failed to parse Gemini response as JSON");

  return JSON.parse(jsonMatch[0]);
}

async function generateImage(headline: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-preview-image-generation" });

  const prompt = `Generate a visually striking, dark-themed image (1080x1080) for a social media post about: "${headline}".
Style: Dark background, cyberpunk/tech aesthetic, subtle cyan and green glows, abstract code patterns. No text in the image.
The image should feel like a futuristic tech event promotion.`;

  const result = await model.generateContent(prompt);
  const response = result.response;

  for (const part of response.candidates?.[0]?.content?.parts ?? []) {
    if (part.inlineData) {
      const imageBuffer = Buffer.from(part.inlineData.data, "base64");
      const imagePath = path.join(OUTPUT_DIR, "ai-image.png");
      fs.writeFileSync(imagePath, imageBuffer);
      console.log(`Image saved to: ${imagePath}`);
      return imagePath;
    }
  }

  throw new Error("No image generated in Gemini response");
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log("Generating text content...");
  const { headline, caption } = await generateText();
  console.log(`Headline: ${headline}`);
  console.log(`Caption: ${caption}`);

  console.log("Generating image...");
  const imagePath = await generateImage(headline);

  const metadata = {
    headline,
    caption,
    imagePath: "generated/ai-image.png",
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
