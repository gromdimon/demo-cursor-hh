---

## name: generate-content

description: generate video content (headline, caption, image) using gemini api

generate content for the demo video using gemini api.

## style guidelines

- all text lowercase
- no emojis
- no em dashes or long dashes - use hyphens
- concise, direct, developer tone
- swiss design aesthetic for images - black, white, red only

## steps

1. load environment variables from `/Users/gromdimon/Working/cursor-hh-presentation/.env`
2. run the generation script:
  ```bash
   cd /Users/gromdimon/Working/cursor-hh-presentation && set -a && source .env && set +a && cd scripts && bun run generate-content.ts
  ```
3. verify outputs exist:
  - `video/public/generated/metadata.json` - contains headline, caption, imagePath
  - `video/public/generated/ai-image.png` - the generated image
4. print the generated headline and caption to confirm quality
5. if the output contains emojis or uppercase - regenerate

