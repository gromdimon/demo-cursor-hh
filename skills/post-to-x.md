---
name: post-to-x
description: Post the rendered demo video to X (Twitter) with generated caption
---

Post the rendered video and caption to X.

## Prerequisites
- `video/public/generated/metadata.json` must exist
- `video/out/video.mp4` must exist
- X API credentials must be in `.env`

## Steps

1. Load environment variables from `/Users/gromdimon/Working/cursor-hh-presentation/.env`
2. Run the posting script:
   ```bash
   cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && npx bun run post-to-x.ts
   ```
3. Report the tweet URL on success
