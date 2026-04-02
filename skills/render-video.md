---
name: render-video
description: Render the demo video using Remotion with generated content
---

Render the Cursor meetup demo video using Remotion.

## Prerequisites
- `video/public/generated/metadata.json` must exist (run generate-content first)

## Steps

1. Read metadata from `video/public/generated/metadata.json`
2. Run the render script:
   ```bash
   cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && npx bun run render-video.ts
   ```
3. Verify output exists at `video/out/video.mp4`
4. Report render success and file size
