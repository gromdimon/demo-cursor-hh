---
name: generate-content
description: Generate video content (headline, caption, image) using Gemini API for the Cursor Hamburg meetup demo
---

Generate content for the demo video using Gemini API.

## Steps

1. Load environment variables from `/Users/gromdimon/Working/cursor-hh-presentation/.env`
2. Run the generation script:
   ```bash
   cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && npx bun run generate-content.ts
   ```
3. Verify outputs exist:
   - `video/public/generated/metadata.json` — contains headline, caption, imagePath
   - `video/public/generated/ai-image.png` — the generated image
4. Print the generated headline and caption to confirm quality
